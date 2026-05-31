class FormPage{
    fillinEmailAndPasswordHorizontal(email,password)
    {
        cy.get('#inputEmail3')
            .clear()
            .type(email);

        cy.get('#inputPassword3')
            .clear()
            .type(password);
        cy.contains('nb-card', 'Horizontal form')
        .within(() => {
            cy.get('nb-checkbox')
            .scrollIntoView()
            .should('be.visible')
            .click({force: true});
        });
        this.submit();
    }
    submit(){
        cy.contains('nb-card','Horizontal form')
            .within(()=>{   
                // cy.get('[data-cy="signInButton"]')
                //     .scrollIntoView()
                    
                this.getSignIn()
                .scrollIntoView()
                .click({force:true})
            })
    }
    getSignIn(){
        return cy.contains('nb-card','Horizontal form')
            .find('[data-cy="signInButton"]')
    }

}
export default new FormPage();