import LoginForm from "@/components/LoginForm";

export default function Home({loggedIn, onLogin}) {     //giving the log in form to the homepage
    return (
        <>
            <h1>This is Home</h1>
            <LoginForm onLogin={onLogin} loggedIn={loggedIn} />
        </>
    );
};