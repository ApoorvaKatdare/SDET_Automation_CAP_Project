describe('Ensuring tooltips popups cases', () => {
    //const repoUrl = 'https://github.com/ApoorvaTraining/Cypress_Automation';
    const UserName = 'ApoorvaTraining';
    //const repoName = 'Cypress_Automation';
    const repoUrl = `https://github.com/${UserName}`;

    beforeEach(() => {
        // Visit the repository page before running tests
        cy.visit(repoUrl);
    });

    it('To verify tooltip is dispalyed for the Repository created', () => {
        cy.wait(3000);
        
        cy.get("#\\38 72970013 > .repo").trigger('mouseover').and('contain', 'Simplismart-SeleniumAssignment')
        //.get("#tooltip-e6cd29ef-3ecc-4adb-ad5e-9b619340fa5c").should('be.visible')

        // cy.xpath("//tool-tip[@role='tooltip' and contains(text(), 'Simplismart-SeleniumAssignment')]", { timeout: 10000 })
        // .trigger('mouseover')
        // .should('be.visible').and('contain', 'Simplismart-SeleniumAssignment');
        // cy.get('#tooltip-9473b526-8c28-4bfe-8cb9-f108f976a05d')
        // .should('have.attr', 'role', 'tooltip')
        // .trigger('mouseover', { force: true }) 
        // .should('contain', 'Simplismart-SeleniumAssignment');

        // cy.xpath('//*[@class="min-width-0 Link text-bold flex-auto wb-break-all"]//span[contains(text(),"Simplismart-SeleniumAssignment")]')
        // .trigger('mouseover', {force: true}); // Replace with selector for the element that triggers tooltip
        // cy.xpath('//*[@id="tooltip-2d29984d-b2b0-4e4a-bf3f-71a8378b9a15"]') // Tooltip selector
        //   .should('be.visible') // Check if tooltip is visible
        //   .and('contain', 'Simplismart-SeleniumAssignment'); // Verify tooltip text


          //Another approcha as tooltip id are dynamic:
        //   cy.contains('span.repo', 'Simplismart-SeleniumAssignment')
        //   .trigger('mouseover', { force: true });
        
        //   cy.get('[role="tooltip"]')
        //   .should('be.visible')
        //   .and('contain', 'Simplismart-SeleniumAssignment');
    });
});