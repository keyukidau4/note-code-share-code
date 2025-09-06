import * as monaco from "monaco-editor";
import { Editor } from "@monaco-editor/react";

type Prop = {
  language: string;
  defaultHtml: string;
  theme: string;
  onMount: (editor: monaco.editor.IStandaloneCodeEditor) => void;
};

const MonacoCodeContent = ({ language, defaultHtml, theme, onMount }: Prop) => {
  return (
    <>
      <div className="d-flex justify-content-center alight-items-center monacoEditor">
        <Editor
          height={"60vh"}
          defaultLanguage={language}
          defaultValue={defaultHtml}
          theme={theme}
          onMount={onMount}
        />
      </div>
    </>
  );
};

export default MonacoCodeContent;
