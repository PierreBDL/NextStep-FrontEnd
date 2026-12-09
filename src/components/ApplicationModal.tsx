interface ApplicationModalProps {
    isVisible: boolean
}

export default function ApplicationModal ({isVisible = false}: ApplicationModalProps) {
    return (
        <div className={`${isVisible ? "flex" : "hidden"}`}>
            Modal
            <br />
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laboriosam numquam sed suscipit nobis magnam fugit veritatis quo soluta dolor labore voluptatem, quaerat eius quas ipsum officia neque ratione fugiat. Tempora.
        </div>
    )
}