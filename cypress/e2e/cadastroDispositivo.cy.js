describe('Teste API - Automação (Cadastro dispositivo)', () => {
    
    it('cadastrar dispositivo', () => {
            cy.request({
            method: 'POST',
            url: 'https://api.restful-api.dev/objects',
            body:{
                name: "Celular Diogo",
                data: {
                    year: 2026,
                    price: 1550,
                    "CPU model": "Intel Core I9",
                    "Hard disk size": "1 TB"
            },
            }          
        }).then((retorno) =>{
          //Validar minha resposta
            expect(retorno.status).to.equal(200);
            expect(retorno.body.id).not.to.empty;
            expect(retorno.body.name).to.equal("Celular Diogo")
            expect(retorno.body.createdAt).to.greaterThan(0)
        })
    });
});