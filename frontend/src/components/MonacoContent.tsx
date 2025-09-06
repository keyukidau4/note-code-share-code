import React, { useCallback, useEffect, useRef, useState } from "react";
import * as monaco from "monaco-editor";
import axios from "axios";
import type { GetMonaco } from "../types/monaco";
import MonacoCodeContent from "./MonacoCodeContent";
import { useNavigate } from "react-router-dom";

const MonacoContent = () => {
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const [language, setLanguage] = useState("html");
  const [theme, setTheme] = useState("vs-dark");
  const [listCode, setListCode] = useState<Array<GetMonaco>>([]);
  const [total, setTotal] = useState<number>();

  const handleEditorDidMount = (
    editor: monaco.editor.IStandaloneCodeEditor
  ) => {
    editorRef.current = editor;
  };

  const getTenCodeRelated = useCallback(async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/list", {
        withCredentials: true,
      });

      // console.log({ response });
      if (response.status == 200) {
        setListCode(response.data.monacoData);
        setTotal(response.data.total);
      }
    } catch (error) {
      console.log({ error });
      alert("Error When get Data Recent");
    }
  }, []);

  useEffect(() => {
    getTenCodeRelated();
  }, [getTenCodeRelated]);

  const saveMonaco = async () => {
    const code = editorRef.current?.getValue();

    // console.log({ code });
    // return

    if (!code) return;

    const response = await axios.post(
      "http://localhost:5000/api/save-code",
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

    if (response.status == 201) {
      alert("Save success!");

      getTenCodeRelated();
    } else {
      alert("save failed!");
    }
  };

  const defaultHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>
  <button>
    Click Me!
  </button>
</body>
</html>`;

  const navigate = useNavigate();

  const handleChangeToEdit = (id: number) => {
    navigate("/edit/" + id);
    return;
  };

  const handleChangeToDetail = (id: number) => {
    navigate("/detail/" + id);
    return;
  };

  const removeMonaco = async (id: number) => {

    if(!window.confirm(`Are you sure delete this ID:${id}?`)) {
      return
    }

    const response = await axios.delete(
      "http://localhost:5000/api/monaco/"+id,
      {
        withCredentials: true,
      }
    );

    if (response.status == 200) {
      alert("Remove success!");
      getTenCodeRelated();
    } else {
      alert("Remove failed!");
    }
  };

  return (
    <>
      <MonacoCodeContent
        language={language}
        defaultHtml={defaultHtml}
        theme={theme}
        onMount={handleEditorDidMount}
      />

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
          Share
        </button>
      </div>

      {/* table */}
      {total && total >= 1 && (
        <div className="my-4">
          <h4 className="mb-2">List Code Uploaded</h4>

          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>#</th>
                  <th>ID</th>
                  <th>Code(50 characters)</th>
                  <th>Language</th>
                  <th>Theme</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {listCode.map((value, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{value.id}</td>
                    <td>{value.code.substring(0, 20)}...</td>
                    <td>{value.language}</td>
                    <td>{value.theme}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-outline-info py-0"
                        onClick={() => handleChangeToDetail(value.id)}
                      >
                        info
                      </button>
                      <button
                        className="ms-2 btn btn-outline-warning py-0"
                        onClick={() => handleChangeToEdit(value.id)}
                      >
                        edit
                      </button>
                      <button 
                        className="ms-2 btn btn-outline-danger py-0"
                        onClick={() => removeMonaco(value.id)}
                      >
                        del
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

export default MonacoContent;
