export default function ServerTime({time}:{time:string}){
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Server Time Page</h1>
            <p className="text-gray-600">Current Server Time : {time}</p>
        </div>
    );
}


export async function getServerSideProps(){
    const time = new Date().toLocaleString();

    return{
        props: {
            time,
        },
    };
}