import './landing.css'

const Landing = () => {
    return (
        <>
            <section className="home-overlay">
                <section className='landing-left'>
                    <h1>Conference Expense Planner</h1>
                    <h2>Plan your next major event with us! <span className='landing-icon'>🥂</span></h2>
                    <button className='landing-btn'>
                        Get Started
                    </button>
                </section>
                <section className='landing-right'>
                    <h3>
                        Proident ipsum nulla ex voluptate velit elit sint. In enim ex velit ullamco sint do laboris Lorem ad id consequat officia. 
                        Do aute irure esse in sint eu. <br/><br/>
                        Exercitation adipisicing ullamco id aute minim dolore duis est non. Ad magna officia laborum excepteur ex aliquip in quis aute tempor est excepteur Lorem. 
                        Sunt velit sint nulla enim et amet est. Do laboris irure anim in magna laborum minim quis consequat sunt voluptate id excepteur. 
                        Deserunt deserunt commodo est excepteur veniam duis exercitation non aute fugiat reprehenderit sunt elit. <br/><br/>
                        Consequat ullamco fugiat nostrud magna exercitation sint commodo qui pariatur cupidatat ut mollit aute. 
                        Ipsum consectetur velit laboris tempor laborum amet sit irure nisi nisi.
                    </h3>
                </section>
            </section>
        </>
    )
}

export default Landing