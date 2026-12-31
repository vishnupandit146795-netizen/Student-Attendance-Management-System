import React from "react";

function SelectFilter(){
    return(
        <section>
        <div className="outer-content">
            <div className="student-content">
                <h1>Select a Filter</h1>
                <p>you can select various filter from the option<br/>given below</p>
                <div className="form">
                    <form >
                        <div className="inner-form">
                            <h4>Select Any Filter</h4>
                            <div>
                                    <select name="class"  className="select" required>
                                        <option value="">Enter your class</option>
                                        <option value="A">A</option>
                                        <option value="B">B</option>
                                        <option value="C">C</option>
                                        <option value="D">D</option>
                                        <option value="E">E</option>
                                    </select>
                                    <select name="year"className="select" required >
                                        <option value="2000">Enter your year</option>
                                        <option value="2001">2001</option>
                                        <option value="2003">2003</option>
                                        <option value="2004">2004</option>
                                        <option value="2005">2005</option>
                                    </select> 
                                </div>
                            
                               <div>
                                    <input className="input" type="text" placeholder="Enter Roll Number" name="batch"  required />
                                </div>
                           
                            <div>
                                <button className="student-botton" type="submit">SUBMIT</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            <div>

            </div>
        </div>
        <div className=" bottem-content">

        </div>
    </section>
    )
}
export default SelectFilter;