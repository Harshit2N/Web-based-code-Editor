import { useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import LanguageSelector from "./LanguageSelector";
import { CODE_SNIPPETS } from "../../constants";
import Output from "./Output";

const CodeEditor = () => {
  const editorRef = useRef();
  const [value, setValue] = useState("");
  const [language, setLanguage] = useState("javascript");

  const onMount = (editor) => {
    editorRef.current = editor;
    editor.focus();
  };

  const onSelect = (lang) => {
    setLanguage(lang);
    setValue(CODE_SNIPPETS[lang]);
  };

  return (
    <div className="p-4">
      <div className="flex gap-4">
        
        {/* LEFT PANEL */}
        <div className="w-1/2">
          <LanguageSelector language={language} onSelect={onSelect} />

          <Editor
            options={{
              minimap: { enabled: false },
            }}
            height="75vh"
            theme="vs-dark"
            language={language}
            value={value}
            defaultValue={CODE_SNIPPETS[language]}
            onMount={onMount}
            onChange={(val) => setValue(val)}
          />
        </div>

        {/* RIGHT PANEL */}
        <div className="w-1/2">
          <Output editorRef={editorRef} language={language} />
        </div>

      </div>
    </div>
  );
};

export default CodeEditor;
