import { EmployeeCard } from "./EmployeeCard"


export const EmployeeContent = () => {
    return (
        <div className='container pt-10'>
            <div className='border grid grid-cols-2 gap-5 border-[blue] py-10 px-5 rounded-3xl shadow-lg shadow-indigo-100 mb-10'>
                <EmployeeCard  workName={"Dasturchi"} age={12} fullName={"Usmon Nurmuhamedov"} hobbi={"-"} image="/images/usmon.jpeg"/>
                <EmployeeCard  workName={"Dasturchi"} age={12} fullName={"Abdunur Musaxonov"} hobbi={"AI video creator"} image="/images/abdunnur.jpeg"/>
                <EmployeeCard  workName={"Dasturchi"} age={13} fullName={"Ibrohim Zikrullayev"} hobbi={"Football"} image="/images/ibrohim.jpeg"/>
                <EmployeeCard  workName={"Dasturchi"} age={11} fullName={"Muxammadimron Doniyorov"} hobbi={"play roblox game"} image="/images/imron.jpeg"/>
                <EmployeeCard  workName={"Dasturchi"} age={14} fullName={"Bilolodin G'ayratov"} hobbi={"Football"} image="/images/bilol.jpeg"/>
                <EmployeeCard  workName={"Dasturchi"} age={14} fullName={"Raxmatjonov Axmadjon"} hobbi={"-"} image="/images/axmadjon.jpeg"/>
                <EmployeeCard  workName={"Dasturchi"} age={12} fullName={"Akbarshox"} hobbi={"-"} image="/images/akbarshox.jpeg"/>
            </div>
        </div>
    )
}