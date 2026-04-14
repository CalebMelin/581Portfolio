import design1 from './assets/project1/design-1.png'
import design2 from './assets/project1/design-2.png'
import design3 from './assets/project1/design-3.png'
import design4 from './assets/project1/design-4.png'
import execution1 from './assets/project1/execution-1.png'
import execution2 from './assets/project1/execution-2.png'

import project2Design1 from './assets/project2/design-1.png'
import project2Design2 from './assets/project2/design-2.png'
import project2Design3 from './assets/project2/design-3.png'
import project2Execution1 from './assets/project2/execution-1.png'
import project2Execution2 from './assets/project2/execution-2.png'
import project2Execution3 from './assets/project2/execution-3.png'
import project2Execution4 from './assets/project2/execution-4.png'

import project3Design1 from './assets/project3/design-1.png'
import project3Design2 from './assets/project3/design-2.png'


function App() {
  return (
    <div className="page">
      <header className="hero">
        <p className="eyebrow">CPSC 581 Portfolio</p>
        <h1>Caleb Melin</h1>
        <p className="contactEmail">caleb.melin@ucalgary.ca</p>
      </header>

      <main className="projects">
        <section className="projectCard featuredProject">
          <div className="sectionTag">Featured Project</div>
          <h2>Project 1: A Family of Buttons</h2>
          <p className="projectIntro">
            This project introduced me to both my team and the design process we would use
            throughout the rest of the course. It was my first chance to contribute ideas,
            collaborate visually, and later help bring the final product together in code.
          </p>

          <div className="contributionPanel">
            <div className="contributionHeader">
              <h3>My Contributions</h3>
            </div>

            <div className="contributionBlock">
              <div className="contributionTitleRow">
                <span className="contributionNumber">01</span>
                <h4>Design</h4>
              </div>

              <p className="contributionText">
                This first project was my introduction to both my team and the design process
                we would use for the rest of our projects. Therefore we decided as a group to
                first use the 10-10 strategy to figure out a plan for our button creation
                assignment.
              </p>

              <p className="contributionText">
                I ended up coming up with the following ideas to bring to the group.
              </p>

              <div className="designHeroGrid">
                <div className="designImageCard">
                  <img src={design1} alt="Project 1 design sketch 1" className="designImage" />
                </div>
                <div className="designImageCard">
                  <img src={design2} alt="Project 1 design sketch 2" className="designImage" />
                </div>
                <div className="designImageCard">
                  <img src={design3} alt="Project 1 design sketch 3" className="designImage" />
                </div>
                <div className="designImageCard">
                  <img src={design4} alt="Project 1 design sketch 4" className="designImage" />
                </div>
              </div>

              <p className="designFooterNote">
                We did not end up using any of my design ideas for the layout, but the custom
                image buttons were the result of my brainstorming.
              </p>
            </div>

            <div className="contributionBlock">
              <div className="contributionTitleRow">
                <span className="contributionNumber">02</span>
                <h4>Execution</h4>
              </div>

              <p className="contributionText">
                I am very experienced with React, TypeScript, and web development because of
                my summer internship. Therefore the group elected to have me put things
                together at the end of the development process.
              </p>

              <div className="featureStack">
                <article className="featureCard">
                  <div className="featureCardTop">
                    <span className="featureIndex">1</span>
                    <h5>Planet and multi-planet selection logic</h5>
                  </div>

                  <div className="featureImageCard">
                    <img
                      src={execution2}
                      alt="Planet and multi-planet selection logic interface"
                      className="featureImage"
                    />
                  </div>

                  <p className="featureDescription">
                    This logic would allow for different planet combinations to be pressed and trigger special information displays.
                  </p>
                </article>

                <article className="featureCard">
                  <div className="featureCardTop">
                    <span className="featureIndex">2</span>
                    <h5>Information sidebar based on logic</h5>
                  </div>

                  <div className="featureImageCard">
                    <img
                      src={execution1}
                      alt="Information sidebar interface design"
                      className="featureImage"
                    />
                  </div>

                  <p className="featureDescription">
                    I physically designed and coded the aesthetics of the sidebar for the information display.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="projectCard featuredProject">
          <h2>Project 2: Reinventing the Brick</h2>
          <p className="projectIntro">
            This project got our team focused on haptics and had us searching for ways that 
            we could implement creative and out of the box features to a learning experience.
          </p>

          <div className="contributionPanel">
            <div className="contributionHeader">
              <h3>My Contributions</h3>
            </div>

            <div className="contributionBlock">
              <div className="contributionTitleRow">
                <span className="contributionNumber">01</span>
                <h4>Design</h4>
              </div>

              <p className="contributionText">
                In this project, we decided to go with the same 10-10 design formulation. 
                This time, my overarching idea to create a shared 3D module was the most 
                popular and our group decided to go with it.
              </p>

              <div className="designHeroGrid project2DesignGrid">
                <div className="designImageCard">
                  <img src={project2Design1} alt="Project 2 design sketch 1" className="designImage" />
                </div>
                <div className="designImageCard">
                  <img src={project2Design2} alt="Project 2 design sketch 2" className="designImage" />
                </div>
                <div className="designImageCard">
                  <img src={project2Design3} alt="Project 2 design sketch 3" className="designImage" />
                </div>
              </div>

              <p className="designFooterNote">
                I initially did not want to add many physical or haptic implementations, but after 
                discussion with the group, they convinced me that this was the main focus of the 
                project. We ended up deciding to implement voice and physical vibration haptics.
              </p>
            </div>

            <div className="contributionBlock">
              <div className="contributionTitleRow">
                <span className="contributionNumber">02</span>
                <h4>Execution</h4>
              </div>

              <p className="contributionText">
                I focused on implementing the complex speech and haptic interaction features 
                for our CAD learning environment.
              </p>

              <div className="featureStack">
                <article className="featureCard">
                  <div className="featureCardTop">
                    <span className="featureIndex">1</span>
                    <h5>Help Function</h5>
                  </div>

                  <div className="featureImageCard">
                    <img
                      src={project2Execution1}
                      alt="Help Function voice recognition interface"
                      className="featureImage"
                    />
                  </div>

                  <p className="featureDescription">
                    I implemented constant vocal recognition through the application by taking vocal 
                    input, then parsing that input to text. This text was then put through a keyword 
                    search program searching for the specific word "help". This would allow a student's 
                    vocal plea for help from the professor to be recognized digitally.
                  </p>
                </article>

                <article className="featureCard">
                  <div className="featureCardTop">
                    <span className="featureIndex">2</span>
                    <h5>Voice Chat Feature</h5>
                  </div>

                  <div className="featureImageCard">
                    <img
                      src={project2Execution2}
                      alt="Voice chat capabilities interface"
                      className="featureImage"
                    />
                  </div>

                  <p className="featureDescription">
                    I also implemented voice chat capabilities inside the application so that both 
                    student and professor could communicate directly within the CAD module they were 
                    both working in. I was able to implement this through the Chrome Browser's built-in 
                    voice capture feature, then streaming each side's voice to the other side.
                  </p>
                </article>

                <article className="featureCard">
                  <div className="featureCardTop">
                    <span className="featureIndex">3</span>
                    <h5>Expert Notification Vibration Feature</h5>
                  </div>

                  <div className="featureImageCard">
                    <img
                      src={project2Execution3}
                      alt="Notification system visualization"
                      className="featureImage"
                    />
                  </div>

                  <p className="featureDescription">
                    I implemented this vibration feature by triggering an email flow whenever the Help 
                    Function mentioned above was triggered. This flow would send an email to a special 
                    "teacher" device to vibrate whenever a student would need help.
                  </p>

                  <div className="featureImageCard">
                    <img
                      src={project2Execution4}
                      alt="Email notification flow diagram"
                      className="featureImage"
                    />
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="projectCard">
          <h2>Project 3: Convivium</h2>
          <p className="projectIntro">
            This project focused on actual physical interaction and had a hard focus on hardware 
            in addition to the software design.
          </p>

          <div className="contributionPanel">
            <div className="contributionHeader">
              <h3>My Contributions</h3>
            </div>

            <div className="contributionBlock">
              <div className="contributionTitleRow">
                <span className="contributionNumber">01</span>
                <h4>Design</h4>
              </div>

              <p className="contributionText">
                In this project, our brainstorming process involved generating scenarios in a dinner 
                party scenario where we could implement a piece of technology to assist in the experience. 
                I ended up coming up with our group's idea to have a device that assists the host in 
                knowing whether a pot of food has enough food through weight sensing and a light up display.
              </p>

              <div className="designHeroGrid">
                <div className="designImageCard">
                  <img src={project3Design1} alt="Project 3 design sketch 1" className="designImage" />
                </div>
                <div className="designImageCard">
                  <img src={project3Design2} alt="Project 3 design sketch 2" className="designImage" />
                </div>
              </div>
            </div>

            <div className="contributionBlock">
              <div className="contributionTitleRow">
                <span className="contributionNumber">02</span>
                <h4>Execution & Showcase</h4>
              </div>

              <p className="contributionText">
                In this project, our group ended up splitting the work so that only one member was doing 
                the actual coding. As a result, I focused on designing 3D models to more accurately depict 
                what our project elements would look like in real life. These renderings were my introduction 
                to actual 3D design. To create them, I first started in Blender to work out the complex shapes, 
                then moved to Tinkercad to easily share and add simple features upon groupmate request.
              </p>

              
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App