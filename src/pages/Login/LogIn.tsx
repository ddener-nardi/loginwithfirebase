import { useForm } from "react-hook-form";
import Button from "../../components/button";
import InputText from "../../components/inputText";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

import ImageGoogle from "../../../public/google-icon.svg";


const formLoginSchema = z.object({
    email: z.string().email('Por favor, insira um email correto.'),
    password: z.string().min(6, 'Senha deve conter ao menos 6 caracteres')
})

type formLoginProps = z.infer<typeof formLoginSchema>


export default function LogIn() {

    const {register, handleSubmit} = useForm<formLoginProps>({
        resolver: zodResolver(formLoginSchema)
    });

    function handlePrintData(data: formLoginProps) {
        console.log(data);
    }



    return (
        <section className="">
            <div className="max-w-[1386px] py-[120px] mx-auto">
                <div className="text-blue-50 max-w-[386px] w-full bg-blue-900/20 backdrop-blur-2xl  mx-auto px-[36px] pt-6 pb-6 rounded-2xl shadow border-gray-200 border">
                    <div className="mb-5">
                        <h1 className="text-3xl font-jakarta  font-bold text-center">Login</h1>
                    </div>

                    <form action="" onSubmit={handleSubmit(handlePrintData)}>
                        <label htmlFor="email">
                            email:
                            <InputText as="input" type="email" placeholder="insira seu email" {...register("email")}/>
                        </label>
                        <label htmlFor="password" className="block mt-2">
                            senha:
                            <InputText as="input" type="password" placeholder="sua senha" {...register("password")}/>
                        </label>
                        <Button color="secondary">
                            Login
                        </Button>
                    </form>
                    <button className="bg-amber-50 mt-6 px-3 py-3 rounded mx-auto block cursor-pointer">
                        <img className="max-w-[32px] mx-auto" src={ImageGoogle} alt="" />
                        <p className="text-gray-800 text-[12px] mt-2 text-center font-medium max-w-[79px]">Login with google</p>
                    </button>
                </div>
            </div>
        </section>
    );
}