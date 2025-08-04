import { Bio } from "./bio/bio"
import { ImageGallery } from "./imageGalary/ImageGalary"
import { Info } from "./info/info"
import { UploadImage } from "./uploadImage/uploudImage"

export const About = () => {
    return (
        <>
            <div className="flex ">
                <ImageGallery />
                <UploadImage />
            </div>
            <div className="flex ">
                <Bio />
                <Info />
            </div>
        </>

    )
}