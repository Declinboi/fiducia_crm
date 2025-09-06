import Radio from "../radio/radio"

function RadioOption({ icon, text, description, textClassName, descriptionClassName, checked, onChange, name, id }) {
  return (
    <div onClick={onChange} className="flex cursor-pointer self-stretch has-checked:border-primary has-checked:bg-blue-six rounded-2xl has-checked:!text-primary justify-between items-start border border-gray-border-two p-4">
        <div className="flex gap-4 items-center">
            {icon}
            <div className="gap-2 flex flex-col">
                <h5 className={`text-base text-light-text font-semibold ${textClassName}`}>{text}</h5>
                <p className={`text-xs text-gray-twenty-four font-normal ${descriptionClassName}`}>{description}</p>
            </div>
        </div>
        <Radio checked={checked} onChange={onChange} name={name} id={id}  />
    </div>
  )
}

export default RadioOption