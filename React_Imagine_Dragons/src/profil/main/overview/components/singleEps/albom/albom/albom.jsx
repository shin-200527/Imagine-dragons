export const Albom = ({img, name }) => {
    return (
        <div className="">
                <img src={img} alt="cover" className="mb-[14px] w-full" />
                <span className="font-bold text-sm text-gotham-bold">{name}</span>
        </div>
    );
};
