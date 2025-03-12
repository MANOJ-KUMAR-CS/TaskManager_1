import "../style/Alert.css";

const Alert = ({alert,message}) => {
    return (
        <>
            {alert && (
                <div className="alert">
                    <h2>{ message}</h2>
                </div>
            )}

        </>
    );
};

export default Alert;
