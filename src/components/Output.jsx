import { useState } from "react";
import { executeCode } from "../../api";

const Output = ({ editorRef, language }) => {
  const [output, setOutput] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const runCode = async () => {
    const sourceCode = editorRef.current.getValue();
    if (!sourceCode) return;

    try {
      setIsLoading(true);

      const { run: result } = await executeCode(language, sourceCode);

      setOutput(result.output.split("\n"));
      setIsError(!!result.stderr);

    } catch (error) {
      console.error(error);
      alert(error.message || "Unable to run code");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-1/2">
      
      {/* Title */}
      <p className="mb-2 text-lg text-gray-200">Output</p>

      {/* Run Button */}
      <button
        onClick={runCode}
        disabled={isLoading}
        className="mb-4 px-4 py-2 rounded-lg border border-green-500 text-green-400 
        hover:bg-green-600 hover:text-white transition disabled:opacity-50"
      >
        {isLoading ? "Running..." : "Run Code"}
      </button>

      {/* Output Terminal */}
      <div
        className={`h-[75vh] p-3 rounded border overflow-auto font-mono text-sm
        ${isError 
          ? "border-red-500 text-red-400 bg-black" 
          : "border-[#333] text-green-400 bg-black"
        }`}
      >
        {output ? (
          output.map((line, i) => (
            <div key={i}>{line}</div>
          ))
        ) : (
          <span className="text-gray-500">
            Click "Run Code" to see the output here
          </span>
        )}
      </div>

    </div>
  );
};

export default Output;
