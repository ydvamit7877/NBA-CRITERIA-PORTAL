import React, { useEffect, useState } from "react";
import "./criterion3.css";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Criterion3() {

const [fileURL,setFileURL] = useState<string | null>(null);

useEffect(()=>{
AOS.init({duration:1000});
},[]);

const handleFileChange = (e:React.ChangeEvent<HTMLInputElement>)=>{

const file = e.target.files?.[0];

if(file){
setFileURL(URL.createObjectURL(file));
}

};

return (

<div className="criterion-page">

<h1 className="title">
Course Outcomes and Program Outcomes
</h1>


{/* 3.1 CO PO correlation */}

<h2 className="section-title">
3.1 Establish correlation between Course Outcomes and Program Outcomes
</h2>

<p className="description">
Course Outcomes are mapped with Program Outcomes and Program Specific Outcomes
to measure attainment levels and evaluate effectiveness of curriculum delivery.
</p>


{/* Program articulation matrix */}

<h3 className="sub-title">Program Articulation Matrix</h3>

<div className="table-container">

<table>

<thead>

<tr>
<th>Course</th>
<th>PO1</th>
<th>PO2</th>
<th>PO3</th>
<th>PO4</th>
<th>PO5</th>
<th>PO6</th>
<th>PO7</th>
<th>PO8</th>
<th>PO9</th>
<th>PO10</th>
<th>PO11</th>
<th>PO12</th>
</tr>

</thead>

<tbody>

<tr>
<td>C101</td>
<td>3</td>
<td>2</td>
<td>1</td>
<td>2</td>
<td>1</td>
<td>-</td>
<td>2</td>
<td>1</td>
<td>-</td>
<td>2</td>
<td>1</td>
<td>-</td>
</tr>

<tr>
<td>C102</td>
<td>2</td>
<td>3</td>
<td>2</td>
<td>1</td>
<td>2</td>
<td>-</td>
<td>1</td>
<td>1</td>
<td>-</td>
<td>2</td>
<td>1</td>
<td>-</td>
</tr>

</tbody>

</table>

</div>


{/* Course articulation */}

<h3 className="sub-title">Course Articulation Matrix</h3>

<div className="table-container">

<table>

<thead>

<tr>
<th>CO</th>
<th>PO1</th>
<th>PO2</th>
<th>PO3</th>
<th>PO4</th>
<th>PO5</th>
<th>PO6</th>
</tr>

</thead>

<tbody>

<tr>
<td>CO1</td>
<td>3</td>
<td>2</td>
<td>1</td>
<td>2</td>
<td>-</td>
<td>1</td>
</tr>

<tr>
<td>CO2</td>
<td>2</td>
<td>3</td>
<td>2</td>
<td>1</td>
<td>-</td>
<td>1</td>
</tr>

</tbody>

</table>

</div>


{/* 3.2 attainment */}

<h2 className="section-title">
3.2 Attainment of Course Outcomes
</h2>

<div className="cards">

<div className="card">
<h3>Semester End Examination</h3>
<p>
Course outcomes are measured through semester end examinations.
</p>
</div>

<div className="card">
<h3>Internal Assessment</h3>
<p>
Assignments, quizzes and presentations are used for evaluation.
</p>
</div>

<div className="card">
<h3>Laboratory Evaluation</h3>
<p>
Lab experiments and project work are used to assess outcomes.
</p>
</div>

</div>


{/* PO attainment */}

<h2 className="section-title">
3.3 Attainment of Program Outcomes
</h2>

<h3 className="sub-title">
PO Attainment
</h3>

<div className="table-container">

<table>

<thead>

<tr>
<th>Course</th>
<th>PO1</th>
<th>PO2</th>
<th>PO3</th>
<th>PO4</th>
<th>PO5</th>
<th>PO6</th>
<th>PO7</th>
<th>PO8</th>
<th>PO9</th>
<th>PO10</th>
<th>PO11</th>
<th>PO12</th>
</tr>

</thead>

<tbody>

<tr>
<td>C101</td>
<td>2.5</td>
<td>2.0</td>
<td>1.8</td>
<td>2.1</td>
<td>1.5</td>
<td>1.2</td>
<td>1.3</td>
<td>1.2</td>
<td>1.1</td>
<td>1.4</td>
<td>1.3</td>
<td>1.2</td>
</tr>

</tbody>

</table>

</div>


{/* Survey attainment */}

<h3 className="sub-title">
Indirect Attainment (Survey)
</h3>

<div className="table-container">

<table>

<thead>

<tr>
<th>Survey</th>
<th>PO1</th>
<th>PO2</th>
<th>PO3</th>
<th>PO4</th>
<th>PO5</th>
<th>PO6</th>
</tr>

</thead>

<tbody>

<tr>
<td>Student Survey</td>
<td>2.4</td>
<td>2.1</td>
<td>1.9</td>
<td>2.0</td>
<td>1.6</td>
<td>1.3</td>
</tr>

<tr>
<td>Alumni Survey</td>
<td>2.5</td>
<td>2.2</td>
<td>2.0</td>
<td>2.1</td>
<td>1.7</td>
<td>1.4</td>
</tr>

</tbody>

</table>

</div>


{/* evidence */}

<h2 className="section-title">
Evidence Upload
</h2>

<div className="upload-box">

<input type="file" onChange={handleFileChange} />

</div>

{fileURL && (

<div className="viewer">

<h3>Document Preview</h3>

{fileURL.includes(".pdf") ?

<iframe src={fileURL} width="100%" height="500px"></iframe>

:

<img src={fileURL} alt="evidence" />

}

</div>

)}

</div>

);
}