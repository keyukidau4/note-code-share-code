// import { Editor } from "@monaco-editor/react";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import type { GetMonaco } from "../types/monaco";
import { Editor } from "@monaco-editor/react";

const MonacoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [monacoData, setMonacoData] = useState<GetMonaco>();

  const getCodeDetail = useCallback(async () => {
    const response = await axios.get(`http://localhost:5000/api/monaco/${id}`, {
      withCredentials: true,
    });

    // console.log({ response });

    if (response.status == 200 && response.data.monacoData) {
      setMonacoData(response.data.monacoData);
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

  return (
    <div>
      <div className="my-4 ms-1">
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Back
        </button>
      </div>

      {monacoData && (
        <div>
          <div className="d-flex">
            <h4>Language: {monacoData?.language}</h4>
            <h4 className="ms-3">Theme: {monacoData?.theme}</h4>
          </div>
          <div className="d-flex justify-content-center alight-items-center monacoEditor">
            <Editor
              height={"60vh"}
              defaultLanguage={monacoData?.language}
              defaultValue={monacoData?.code}
              theme={monacoData?.theme}
              // onMount={handleEditorDidMount}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MonacoDetail;
