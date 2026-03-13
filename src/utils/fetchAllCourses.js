

export const fetchAllCourses = async (url) => {
        try {
        const res = await fetch(url + "/api/courses", {
            credentials: "include", 
        })
        if (res.ok) {
            const data = await res.json();
            return data;
        }        
        console.log("data", data);       
    } catch (error) {
        console.error("Error fetching courses:", error);      
    }
}