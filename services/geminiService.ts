import { GoogleGenAI } from "@google/genai";

export const generateRustModule = async (): Promise<string> => {
  // STRICT: Always access process.env.API_KEY directly when initializing.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Act as a QA Automation Lead specializing in Rust and Wasm.

    Task: Create a Rust integration test suite ('tests/integration.rs') for the Sovereign Transaction Engine.

    Requirements:
    1. Mock Data:
       - Define 3 const strings containing valid ISO 20022 (pacs.008) XML:
         a) 'salary_payment.xml': High value, but Purpose Code 'SALA' (Salary). Expect: APPROVE.
         b) 'high_value_sanction.xml': High value (>10k), Country 'NK' (North Korea). Expect: REJECT.
         c) 'standard_trade.xml': Medium value, Safe country. Expect: BANDIT (Non-deterministic/Approve for test).

    2. Test Runner Logic:
       - Use '[tokio::test]'.
       - Setup 'wasmtime::Engine' with component model enabled.
       - Setup 'Linker' and mock the 'audit-log' import (print to stdout).
       - Load the 'decision_engine.wasm' (assume it exists at '../target/wasm32-wasip2/release/decision_engine.wasm').
       - Instantiate the component.

    3. Assertions:
       - For each XML, parse it (you can stub the parser call or include a minimal regex extractor for the test if the parser lib isn't linked).
       - Call the Wasm 'decide' function with the extracted fields.
       - Assert that the returned 'routing-decision' matches expectations.

    4. Output:
       - Provide the full 'tests/integration.rs' code.
       - Include comments explaining the test coverage.

    Format:
    Provide the code in a single section.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    let text = response.text || '// No code generated.';
    // Cleanup markdown if present
    text = text.replace(/^```rust\s*/, '').replace(/^```\s*/, '').replace(/```$/, '');
    return text;
  } catch (err: any) {
    console.error("Gemini Generation Error:", err);
    throw new Error(err.message || "Failed to generate Integration Tests.");
  }
};