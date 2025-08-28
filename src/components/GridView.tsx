import { useState } from "react"
import { cn } from "../utils/cn"

interface GridViewProps {
  initialColorClass?: string
  clickedColorClass?: string
}

const GridView: React.FC<GridViewProps> = ({
  initialColorClass = "bg-lined-blue",
  clickedColorClass = "bg-lined-red",
}) => {
  const buttonsArray = Array.from({ length: 7 })
  const [activeButtons, setActiveButtons] = useState<number[]>([])

  const handleButtonClick = (index: number) => {
    if (!activeButtons.includes(index)) {
      setActiveButtons((prev) => [...prev, index])
      setTimeout(() => {
        setActiveButtons((prev) => prev.filter((i) => i !== index))
      }, 2000)
    }
  }

  const isButtonActive = (index: number) => activeButtons.includes(index)

  return (
    <div className="border-neutral-700 rounded-sm p-4 border-2 grid grid-cols-3">
      {buttonsArray.map((_, index) => (
        <button
          key={`index-${index}`}
          className={cn(
            "border p-2 m-1 cursor-pointer w-16 h-16 sm:w-20 sm:h-20 rounded-sm border-neutral-700 bg-dashed hover:opacity-70 transition-all duration-200",
            {
              [initialColorClass]: !isButtonActive(index),
              [clickedColorClass]: isButtonActive(index),
              "col-start-3": index === 3,
              "pointer-events-none": activeButtons.includes(index),
            }
          )}
          onClick={() => handleButtonClick(index)}
        ></button>
      ))}
    </div>
  )
}

export default GridView
