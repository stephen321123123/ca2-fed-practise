import {useEffect, useState} from 'react';
import axios from 'axios';
import {Link} from "react-router";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"    //paste card component from shadcn docs

import {Button} from '@/components/ui/button'

export default function Index(){

    const [festivals, setFestivals] = useState([]); //store festivals data

    useEffect(() => {

        // axios.get('https://festivals-api.vercel.app/festivals')
        // .then(response => {
        //     console.log(response.data);
        //     setFestivals(response.data);
        // })
        // .catch(err => console.log(err));

        const fetchFestivals = async () => {   //async (runs here, not in main engine)
            const options = {
                method: 'GET',
                url: 'https://festivals-api.vercel.app/festivals'       //makes copy/paste easier
            };

            try{
                let response = await axios.request(options);  //connect to api first, WHEN DONE run this code (await)
                console.log(response.data);
                setFestivals(response.data);
            }catch(err){
                console.log(err)
            }
        };

        fetchFestivals();

    }, []);

    const festivalCards = festivals.map((festival) => {      //loop to each festival in the festivals array
        return(
            <Card>
  <CardHeader>
    <CardTitle>{festival.title}</CardTitle>
    <CardDescription>{festival.description}</CardDescription>
    {/* <CardAction>Card Action</CardAction> */}
  </CardHeader>
  {/* <CardContent>
    <p>Card Content</p>
  </CardContent> */}
  <CardFooter>
    <Button
    variant='outline'
    size='md'
    ><Link to={`/festivals/${festival.id}`}>View</Link></Button>
  </CardFooter>
</Card>
        );
        
});

 return(
        <>
        <h1>Festivals Page</h1>
        {festivalCards}
        </>
        
    );
};