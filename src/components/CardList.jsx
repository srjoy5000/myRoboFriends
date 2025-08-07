import Card from './Card.jsx'

const CardList = ({ robots }) => {
    return (
        <div>
            {
                robots.map((val, i) => {
                    return <Card
                        key={robots[i].id}
                        id={robots[i].id}
                        name={robots[i].name}
                        email={robots[i].email}
                    />
                })
            }
        </div>
    )
}

export default CardList