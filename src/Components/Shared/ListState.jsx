const ListState = ({ isPending, isError, isEmpty, emptyText }) => {
    if (isPending) return <p className="text-center my-8"><span className="loading loading-ring loading-xl"></span></p>;
    if (isError) return <p className="text-center text-error my-8">Could not load data. Please check that the server and database are running.</p>;
    if (isEmpty) return <p className="text-center text-gray-500 my-8">{emptyText}</p>;
    return null;
};

export default ListState;
