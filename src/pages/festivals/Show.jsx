import {useEffect, useState} from 'react';
import axios from 'axios';
import {useParams} from 'react-router';

export default function Show(){
    const [festivals, setFestival] = useState([]); //stores a festival data
    const {id} = useParams();

    let token = localStorage.getItem('token');

    useEffect(() => {
        const fetchFestival = async () => {   //async (runs here, not in main engine)
            const options = {
                method: 'GET',
                url: `https://festivals-api.vercel.app/festivals/${id}`,      //makes copy/paste easier
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            try{
                let response = await axios.request(options);  //connect to api first, WHEN DONE run this code (await)
                console.log(response.data);
                setFestival(response.data);
            }catch(err){
                console.log(err)
            }
        };

        fetchFestival();
    }, []);

    return (                      //time to do the log in ......
        <>
        Show Festival
        </>
    );        
}




