export const useLocalStorage = (): (e: React.ChangeEvent <HTMLInputElement>) => void => {
    const handle = (e: React.ChangeEvent <HTMLInputElement>) => {
        localStorage.setItem("userName", JSON.stringify(e.target.value));
    };

    return handle;
}
