/// <reference types="cypress" />
import FormPage from '../pages/FormPage';
describe("Automate and Test Angular Web Application",()=>{
     const expectedTexts = [
    'Inline form',
    'Using the Grid',
    'Basic form',
    'Form without labels',
    'Block form',
    'Horizontal form'
  ]
    let testData
    beforeEach(()=>{
        cy.visit("http://localhost:4200/pages")
        cy.fixture("EmailAndPassword.json").then((data)=>{
            testData=data;
        })
    })
    it("Detailed Scenario_1",()=>{
        cy.contains('Forms')
            .click()
        cy.contains('Form Layouts')
            .should('be.visible')
            .click()
        FormPage.fillinEmailAndPasswordHorizontal(testData.email,testData.password)
        FormPage.getSignIn()
            .should('contain.text',"Sign in")
    })
    it('Detailed Scenario_2',()=>{
        cy.contains('Forms')
            .click()
        cy.contains('Form Layouts')  
            .click()
        cy.get('nb-radio')
            .eq(0)
            .find('input[type="radio"]')
            .should('not.be.disabled')
            .scrollIntoView()
            .click({force: true})
        cy.get('nb-radio')
            .eq(1)
            .find('input[type="radio"]')
            .should('not.be.disabled')
            .scrollIntoView()
            .click({force: true})
        cy.get('nb-radio')
            .eq(1)
            .find('input[type="radio"]')
            .should('be.checked')
        cy.get('nb-radio')
            .eq(2)
            .find('input[type="radio"]')
            .should('be.disabled')
            .then(()=>{
                cy.get('nb-radio')
                .eq(2)
                .find('input[type="radio"]')
                .should('be.disabled')
            })
    })
    it("Detailed Scenario_3",()=>{
        cy.contains('Modal & Overlays')
            .click()
        cy.contains('Toastr')
            .click()
        cy.get('nb-checkbox')
            .each(($el,index) =>{
                cy.wrap($el)
                    .find('input[type="checkbox"]')
                    // // .find('span.custom-checkbox')
                    .scrollIntoView()
                    .check({force:true})
            })
        cy.get('nb-checkbox')
            .each(($el,index)=>{
                cy.wrap($el)
                    .find('input[type="checkbox"]')
            })
        cy.get('nb-checkbox')
            .eq(1)
            .click()
    })
});