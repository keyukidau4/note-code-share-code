import React, { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import type { GetMonaco } from "../types/monaco";
import axios from "axios";
import { Editor } from "@monaco-editor/react";
import * as monaco from "monaco-editor";

const MonacoEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const [language, setLanguage] = useState("html");
  const [theme, setTheme] = useState("vs-dark");

  const [monacoData, setMonacoData] = useState<GetMonaco>();

  const getCodeDetail = useCallback(async () => {
    const response = await axios.get(`http://localhost:5000/api/monaco/${id}`, {
      withCredentials: true,
    });

    // console.log({ response });

    if (response.status == 200 && response.data.monacoData) {
      setMonacoData(response.data.monacoData);

      setLanguage(response.data.monacoData.language);
      setTheme(response.data.monacoData.theme);
    } else {
      alert("Get data error!");
    }
  }, [id]);

  useEffect(() => {
    getCodeDetail();
  }, [getCodeDetail]);

  if (!id || isNaN(+id)) {
    window.alert("Not valid id");
    return <Navigate to={"/"} replace />;
  }

  const handleEditorDidMount = (
    editor: monaco.editor.IStandaloneCodeEditor
  ) => {
    editorRef.current = editor;
  };

  const saveMonaco = async () => {
    const code = editorRef.current?.getValue();

    // console.log({ code });
    // return

    if (!code) return;

    const response = await axios.put(
      "http://localhost:5000/api/monaco/"+id,
      {
        code,
        theme,
        language,
      },
      {
        withCredentials: true,
      }
    );

    // console.log({ response });

    if (response.status == 200) {
      alert("Update success!");
    } else {
      alert("Update failed!");
    }
  };

  return (
    <div>
      <div className="my-4 ms-1">
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Back
        </button>
      </div>

      <div className="d-flex justify-content-center alight-items-center monacoEditor">
        {monacoData && (
          <Editor
            height={"60vh"}
            defaultLanguage={monacoData?.language}
            defaultValue={monacoData?.code}
            theme={monacoData?.theme}
            onMount={handleEditorDidMount}
          />
        )}
      </div>

      <div className="d-flex justify-content-between">
        <div className="mt-2 d-flex">
          <select
            className="form-select"
            value={language}
            onChange={(e) => {
              const newLang = e.target.value;
              setLanguage(newLang);
            }}
            style={{
              width: "max-content",
            }}
          >
            <option value="html">HTML</option>
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="python">Python</option>
            <option value="json">JSON</option>
            <option value="cpp">C++</option>
          </select>

          <select
            className="ms-2 form-select"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            style={{
              width: "max-content",
            }}
          >
            <option value="vs-dark">Dark</option>
            <option value="vs-light">Light</option>
          </select>
        </div>

        <button className="btn btn-primary py-0" onClick={saveMonaco}>
          Update
        </button>
      </div>
    </div>
  );
};

export default MonacoEdit;
