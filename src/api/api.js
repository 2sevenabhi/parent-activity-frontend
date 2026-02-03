import axios from "axios";

export default axios.create({
    baseURL: "https://child-activity-suggester.onrender.com",
    headers: {
        "Content-Type": "application/json",
    },
});
