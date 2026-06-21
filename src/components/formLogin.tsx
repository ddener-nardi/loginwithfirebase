import InputText from "./inputText";


export default function FormLogin() {
    return (
        <form>
            <label htmlFor="email">
                <InputText name="email" as="input"/>
            </label>
            <label htmlFor="password">
                <InputText name="password" as="input" type=""/>
            </label>
        </form>
    );
}