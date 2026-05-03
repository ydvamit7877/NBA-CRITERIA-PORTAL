import React, { useEffect, useState } from "react";
import "./criterion1.css";
import AOS from "aos";
import "aos/dist/aos.css";

const Criterion1: React.FC = () => {

  const defaultMatrix = [
    ["3","2","1"],
    ["2","3","1"],
    ["1","2","3"],
    ["2","1","3"]
  ];

  const [matrix,setMatrix] = useState<string[][]>(() => {
    const saved = localStorage.getItem("peoMatrix");
    return saved ? JSON.parse(saved) : defaultMatrix;
  });


  /* Evidence */

  const [evidences,setEvidences] = useState<any[]>(()=>{
    const saved = localStorage.getItem("criterion1Evidence");
    return saved ? JSON.parse(saved) : [];
  });


  useEffect(()=>{
    AOS.init({
      duration:1000,
      once:true
    });
  },[]);


  useEffect(()=>{
    localStorage.setItem("criterion1Evidence",JSON.stringify(evidences));
  },[evidences]);


  const handleMatrixChange = (row:number,col:number,value:string)=>{

    setMatrix(prev => {

      const updated = prev.map(r => [...r]);
      updated[row][col] = value;

      localStorage.setItem("peoMatrix", JSON.stringify(updated));

      return updated;

    });

  };


  /* Upload Evidence */

  const handleUpload=(e:any)=>{

    const files = Array.from(e.target.files);

    const newFiles = files.map((file:any)=>({

      name:file.name,
      url:URL.createObjectURL(file),
      date:new Date().toLocaleDateString(),
      time:new Date().toLocaleTimeString()

    }));

    setEvidences([...evidences,...newFiles]);

  }


  const deleteEvidence=(index:number)=>{

    const updated=[...evidences];
    updated.splice(index,1);
    setEvidences(updated);

  }


  return (

    <div className="criterion-page">

      <h1 className="title" data-aos="fade-down">
        Vision, Mission and Program Educational Objectives
      </h1>


      {/* 1.1 Vision */}

      <h2 className="section-title">
        1.1 Vision and Mission
      </h2>

      <div className="section">

        <div className="text">

          <h3>Vision</h3>

          <p>
            To emerge as a center of excellence in technical education by producing
            competent professionals with strong ethical values, innovative thinking
            and the ability to contribute effectively to industry and society.
          </p>

        </div>

        <div className="image">

          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
            alt="Vision"
          />

        </div>

      </div>


      {/* Mission */}

      <div className="section reverse">

        <div className="image">

          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7"
            alt="Mission"
          />

        </div>

        <div className="text">

          <h3>Mission</h3>

          <ul>
            <li>Provide high quality technical education through effective teaching and learning processes.</li>
            <li>Promote research, innovation and problem solving skills among students.</li>
            <li>Encourage collaboration with industries and professional organizations.</li>
            <li>Develop leadership, teamwork and ethical responsibility among graduates.</li>
          </ul>

        </div>

      </div>



      {/* 1.2 PEO */}

      <h2 className="section-title">
        1.2 Program Educational Objectives
      </h2>

      <div className="cards">

        <div className="card">
          <h3>PEO 1</h3>
          <p>Successful career in industry or higher education.</p>
        </div>

        <div className="card">
          <h3>PEO 2</h3>
          <p>Solve real world engineering problems.</p>
        </div>

        <div className="card">
          <h3>PEO 3</h3>
          <p>Lifelong learning and innovation.</p>
        </div>

        <div className="card">
          <h3>PEO 4</h3>
          <p>Leadership and ethical responsibility.</p>
        </div>

      </div>



      {/* 1.3 */}

      <div className="info-box">

        <h2>
          1.3 Publication and Dissemination of Vision, Mission and PEOs
        </h2>

        <p>
          The Vision, Mission and Program Educational Objectives (PEOs)
          are communicated to stakeholders through the institute website,
          departmental notice boards, curriculum documents and academic
          brochures.
        </p>

      </div>



      {/* 1.4 */}

      <div className="process-container">

        <h2 style={{color:"#1a73e8"}}>
          1.4 Process for Defining Vision, Mission and PEOs
        </h2>

        <div className="process-step">
          <div className="step-number">1</div>
          <div className="step-text">
            Faculty members discuss academic goals and expectations.
          </div>
        </div>

        <div className="process-step">
          <div className="step-number">2</div>
          <div className="step-text">
            Feedback from students, alumni and industry experts is collected.
          </div>
        </div>

        <div className="process-step">
          <div className="step-number">3</div>
          <div className="step-text">
            Department advisory committee reviews suggestions.
          </div>
        </div>

        <div className="process-step">
          <div className="step-number">4</div>
          <div className="step-text">
            Final statements are approved and implemented.
          </div>
        </div>

      </div>



      {/* MATRIX */}

      <h2 className="section-title">
        1.5 Mission – PEO Matrix
      </h2>

      <div className="table-container">

        <table>

          <thead>
            <tr>
              <th>PEO</th>
              <th>M1</th>
              <th>M2</th>
              <th>M3</th>
            </tr>
          </thead>

          <tbody>

            {matrix.map((row,rowIndex)=>(

              <tr key={rowIndex}>

                <td>PEO{rowIndex+1}</td>

                {row.map((cell,colIndex)=>(

                  <td key={colIndex}>

                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={cell}
                      onChange={(e)=>handleMatrixChange(rowIndex,colIndex,e.target.value)}
                    />

                  </td>

                ))}

              </tr>

            ))}

          </tbody>

        </table>

      </div>



      {/* Evidence Upload */}

      <h2 className="section-title">
        Upload Evidence
      </h2>

      <div className="upload-box">

        <input type="file" multiple onChange={handleUpload}/>

      </div>


      <div className="info-box">
        <h3>Total Evidence Uploaded : {evidences.length}</h3>
      </div>


      <table className="table-container">

        <thead>

          <tr>

            <th>File</th>
            <th>Date</th>
            <th>Time</th>
            <th>Preview</th>
            <th>Download</th>
            <th>Delete</th>

          </tr>

        </thead>

        <tbody>

          {evidences.map((item,i)=>(

            <tr key={i}>

              <td>{item.name}</td>
              <td>{item.date}</td>
              <td>{item.time}</td>

              <td>
                <a href={item.url} target="_blank">👁</a>
              </td>

              <td>
                <a href={item.url} download>⬇</a>
              </td>

              <td>

                <button
                className="upload-btn"
                onClick={()=>deleteEvidence(i)}
                >

                ❌

                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

};

export default Criterion1;