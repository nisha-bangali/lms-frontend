import React, { useContext, useEffect, useState } from 'react'
import CourseCard from '../components/CourseCard'
import InputField from '../components/InputField';
import { useParams } from 'react-router-dom';
import { fetchAllCourses } from '../utils/fetchAllCourses';
import { useSearchParams } from "react-router-dom";
import { AuthContext } from '../context/AuthContext';

const CourseList = () => {

    const [allCourses, setAllCourses] = useState([]);
    const [filteredCourses, setFilteredCourses] = useState([])
    const { input } = useParams();
    const [inputVal, setInputVal] = useState("");
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") || "";

    const {url} = useContext(AuthContext)


    useEffect(() => {
        fetchAllCourses(url).then(data => {
            setAllCourses(data);
        }).catch((err) => {
            console.log(err);
        })
    }, [input,])

    useEffect(() => {
        if (allCourses.length > 0) {
            const tempCourses = allCourses.slice();
            query
                ? setFilteredCourses(
                    tempCourses.filter(course =>
                        course.title.toLowerCase().includes(query.toLowerCase())
                    )
                )
                : setFilteredCourses(tempCourses);
        }
    }, [allCourses, query]);

    const removeFilter = () => {
        setFilteredCourses(allCourses);
        setInputVal("");
        setSearchParams({}); // Clear the query parameter from the URL
    };

    const handleCourseRemoved = (id) => {
        setAllCourses((prev) => prev.filter((course) => course._id !== id));
    };


    return (
        <div className="max-w-7xl mx-auto px-6 py-20">
            <div className='flex flex-col md:flex-row justify-between items-center mb-12 gap-6'>
                <h1 className="text-3xl font-bold text-gray-900 ">🎓 All Courses</h1>
                <div className='w-full md:w-1/2'>
                    <InputField data={inputVal} setInput={setInputVal} setSearchParams={setSearchParams} />
                </div>

            </div>
            {
                inputVal && (
                    <div className='flex border bored-gray-300 rounded-md px-4 py-2 w-fit items-center gap-3 text-gray-600 mb-4'>
                        <p className='text-gray-600'>{inputVal}</p>
                        <i className="fa-solid fa-xmark" onClick={removeFilter}></i>
                    </div>
                )
            }
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {filteredCourses.length > 0 ? (
                    filteredCourses.map((course, index) => (
                        <CourseCard key={course._id || index} course={course} onCourseRemoved={handleCourseRemoved} />
                    ))
                ) : (
                    <p className="text-gray-600">Loading...</p>
                )}
            </div>
        </div>

    )
}

export default CourseList
