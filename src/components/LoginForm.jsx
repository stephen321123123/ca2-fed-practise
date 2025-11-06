import {useState} from 'react'
import axios from 'axios';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginForm(loggedIn, onLogin){
    const [form, setForm] = useState({});

    const handleForm = e => {
        setForm({...form,
            [e.target.name]: e.target.value       //when handleForm runs, check e.target, its name, and value = to the name given
        });
    };

    const submitForm = (e) => {
        e.preventDefault();        //so page doesnt refresh wehn the form is submitted

        const fetchLogin = async () => {   //async (runs here, not in main engine)
            const options = {
                method: 'POST',
                url: 'https://festivals-api.vercel.app/login',       //makes copy/paste easier
                data: form
            };

            try{
                let response = await axios.request(options);  //connect to api first, WHEN DONE run this code (await)
                console.log(response.data);

                onLogin(true, response.data.token)
            }catch(err){
                console.log(err.response.data)
            }
        };

        fetchFestivals();

        console.log(form);
    };

    return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit = {submitForm}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                onChange={handleForm}
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input 
              id="password" 
              name="password" 
              type="password" 
              required 
              onChange={handleForm} />
            </div>
          </div>
        </form>
      </CardContent>

      <CardFooter className="flex-col gap-2 ">
        <Button type="submit" className="w-full"  >
          Login
        </Button>
      </CardFooter>
    </Card>
    );
}

//1 make a form
//2 how go i login
//3