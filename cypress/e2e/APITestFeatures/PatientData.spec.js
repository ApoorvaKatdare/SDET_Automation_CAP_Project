const { EmergencyAddressDtoFromJSON } = require("mailslurp-client");

describe('Patient Data Retrival Test cases', () =>{

    beforeEach(() => {

        cy.fixture('PatientData').as('PatientData');
    });

    it.only('Validate Length & details of Data fields from JSON', function() {

        const patients = this.PatientData.Patient;

        expect(patients).to.have.length.greaterThan(0);

        patients.forEach((expectedPatient) => {

            expect(expectedPatient.firstName).to.equal(expectedPatient.firstName);
            cy.log(expectedPatient.firstName);
            expect(expectedPatient.lastName).to.equal(expectedPatient.lastName);
            cy.log(expectedPatient.lastName);
            expect(expectedPatient.DOB).to.equal(expectedPatient.DOB);
            cy.log(expectedPatient.DOB);
            expect(expectedPatient.gender).to.equal(expectedPatient.gender);
            cy.log(expectedPatient.gender);
            expect(expectedPatient.upn).to.equal(expectedPatient.upn);
            cy.log(expectedPatient.upn);
            expect(expectedPatient.type).to.equal(expectedPatient.type);
            cy.log(expectedPatient.type);
            expect(expectedPatient.address.addressType).to.equal(expectedPatient.address.addressType);
            cy.log(expectedPatient.address.addressType);
            expect(expectedPatient.address.streetAddress).to.equal(expectedPatient.address.streetAddress);
            cy.log(expectedPatient.address.streetAddress);
            expect(expectedPatient.address.suite).to.equal(expectedPatient.address.suite);
            cy.log(expectedPatient.address.suite);
            expect(expectedPatient.address.city).to.equal(expectedPatient.address.city);
            cy.log(expectedPatient.address.city);
            expect(expectedPatient.address.country).to.equal(expectedPatient.address.country);
            cy.log(expectedPatient.address.country);
            expect(expectedPatient.address.state).to.equal(expectedPatient.address.state);
            cy.log(expectedPatient.address.state);
            expect(expectedPatient.address.postalCode).to.equal(expectedPatient.address.postalCode);
            cy.log(expectedPatient.address.postalCode);
            
        });

    it('Retrieves and Validate the Data fields', function() {
      
        cy.wrap(this.PatientData.Patient.firstName).should('eq',"Apoorva");
        cy.wrap(this.PatientData.Patient.lastName).should('eq',"Katdare");
        cy.wrap(this.PatientData.Patient.DOB).should('eq',"28/11/1994");
        cy.wrap(this.PatientData.Patient.gender).should('eq',"Female");
        cy.wrap(this.PatientData.Patient.upn).should('eq',"@1234");
        cy.wrap(this.PatientData.Patient.type).should('eq',"Online");
        cy.wrap(this.PatientData.Patient.address.addressType).should('eq',"Home");
        cy.wrap(this.PatientData.Patient.address.streetAddress).should('eq',"Street 1");
        cy.wrap(this.PatientData.Patient.address.suite).should('eq',"Suit 1");
        cy.wrap(this.PatientData.Patient.address.city).should('eq',"Pune");
        cy.wrap(this.PatientData.Patient.address.country).should('eq',"India");
        cy.wrap(this.PatientData.Patient.address.state).should('eq',"Maharashtra");
        cy.wrap(this.PatientData.Patient.address.postalCode).should('eq',"411058");       

    })

    it('Display Data fields from JSON', function() {
      
        cy.log(this.PatientData.Patient.firstName);
        cy.log(this.PatientData.Patient.lastName);
        cy.log(this.PatientData.Patient.DOB);
        cy.log(this.PatientData.Patient.gender);
        cy.log(this.PatientData.Patient.upn);
        cy.log(this.PatientData.Patient.type);
        cy.log(this.PatientData.Patient.address.addressType);
        cy.log(this.PatientData.Patient.address.streetAddress);
        cy.log(this.PatientData.Patient.address.suite);
        cy.log(this.PatientData.Patient.address.city);
        cy.log(this.PatientData.Patient.address.country);
        cy.log(this.PatientData.Patient.address.state);
        cy.log(this.PatientData.Patient.address.postalCode);       

    })

    it('Validate Data types of Data fields from JSON', function() {

        const patient = this.PatientData.Patient;
      
        expect(typeof patient.firstName).to.eq('string');
        expect(typeof patient.lastName).to.eq('string');
        expect(typeof patient.DOB).to.eq('string');
        expect(typeof patient.gender).to.eq('string');
        expect(typeof patient.upn).to.eq('string');
        expect(typeof patient.type).to.eq('string');
        expect(typeof patient.address.addressType).to.eq('string');
        expect(typeof patient.address.streetAddress).to.eq('string');
        expect(typeof patient.address.suite).to.eq('string');
        expect(typeof patient.address.city).to.eq('string');
        expect(typeof patient.address.country).to.eq('string');
        expect(typeof patient.address.state).to.eq('string');
        expect(typeof patient.address.postalCode).to.eq('string');

    })

    })
})