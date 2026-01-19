import type { ReactElement } from "react";
import "./Thanks.css";
import {
    BsFillEmojiHeartEyesFill,
    BsFillEmojiSmileFill,
    BsFillEmojiNeutralFill,
    BsFillEmojiFrownFill,
} from "react-icons/bs";

type ThanksProps = {
    data: {
        name: string,
        review: string,
        comment: string
    }
}
type emojiObject = {
    unsatisfied: ReactElement,
    neutral: ReactElement,
    satisfied: ReactElement,
    very_satisfied: ReactElement,
}
const emojiData :emojiObject = {
    unsatisfied: <BsFillEmojiFrownFill />,
    neutral: <BsFillEmojiNeutralFill />,
    satisfied: <BsFillEmojiSmileFill />,
    very_satisfied: <BsFillEmojiHeartEyesFill />,
}

const Thanks = ({data}: ThanksProps) => {
  return (
    <div className="thanks-container">
      <h2>Falta Pouco...</h2>
      <p>
        A sua opinião é muito importante, em breve você receberá um cupom de 10% de desconto para a sua próxima compra.
     </p>
     <p>Para concluir a sua avaliação clique no botão de Enviar abaixo.</p>
     <h3>Aqui está o resumo da sua avaliação {data.name}:</h3>
     <div className="review-data">
        <span>Satisfação com o produto: 
            {emojiData[data.review as keyof emojiObject]} {data.review}</span>
            <p className="review-data">
                <span>Comentário: {data.comment}</span>
            </p>
     </div>
    </div>
  )
}

export default Thanks