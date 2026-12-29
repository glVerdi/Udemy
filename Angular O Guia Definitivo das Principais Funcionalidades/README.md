# Criar projeto
ng new NOME_DO_PROJETO

# Executar projeto
ng serve

# Componentes
É um layout que vai ter e que pode utilizar em vários locais diferentes e dentro do seu código vai ter uma lógica específica.
Quando criar um componente é porque quer alocar uma lógica, somente para aquele lugar, pois ela é específica para aquele lugar.
Não ficar repetindo o mesmo código, criar um componente com aquele código e referenciar este componente.
Primeiro fazer a análise de como vai ser a organização, a componentização desse layout.
Todo componente será uma classa JS.
O primeiro componente a ser executado é o app.component

# Criar componente
ng g c NOME_DOcOMPONENTE

# Módulos
Serve para organizar os componentes. Se tiver componentes com a mesma lógica ou lógica parecida ou na mesma tela, pode criar um módulo para isso e colocar todos os componentes.
Declarar os componentes nesse módulo da primeira tela. Organizar os componentes por módulos, sempre declarar componentes. Se tiver um componente que irá usar na tela 1 e 2, exportar este componente e no módulo 2 importar o módulo 1. Sempre importar módulos
Passar os valores de forma dinâmica, se o que muda uma coisa ou outra, criando um único componente
Quando declara um componente em mais de um módulo - isso dá erro
Criar módulos com componentes específicos, relacionados
O primeiro módulo a ser executado é o app.module e faz o bootstrap do AppComponent

# Criar módulo
Criar um módulo: ng g m NOME_MÓDULO

Fazer a conexão entre o componente, classe typescript e o template desse componente, que é o arquivo HTML. Chamar as propriedades da classe dentro do HTML, se faz utilizando a interpolação {{}}

O binding do angular, ele ouve as propriedades que forem referenciadas 

Se algo está indefinido olocar o optional chaining (?) depois da propriedade que é undefined, mas no futuro ele será um obejto. Colocar dentro da interpolação, que está no HTML a propriedade que está undefined(plano.infos?.tipo), no navegador não mostra nada, pois o valor final é undefined

O ::ng-deep ajuda a acessar classes css dos componentes filhos que utilizamos nos componentes pais. Apartir do componente pai quer alterar algum estilo de algum componente filho. Dpois do ::ng-deep colocar a classe que irá ser alterada ou o id + a classe ou a tag + classe {o que será alterada !important}. Usar dentro da folha dos componentes
O :hot isola toda a atualização do ::ng-deep, utilizar quando quer fazer uma atualização apenas local apenas em um componente, que não quer que vaze para outros componentes

# HTML
No HTML as propriedades são acessadas via JS e irão estar ligadas aos atributos. Atributos e propriedades podem modificar a mesma característica e podem ter o mesmo nome. A class é um atributo, tudo que está dentro da tag será um atributo

# Property binding
Propriedades do HTML dinâmicas, baseado no valor de alguma propriedade do componente, da classe do componente angular []. É mais comum a sua utilização

# Event binding
Pegar/receber os eventos que ocorerão nos elementos HTML ()

# Attribute binding
Atributos de um elemento HTML, antes do atributo colocar [attr.ATRIBUTO-QUE-ESTÁ-USANDO]=""

# CSS Style binding
Estilizar de forma dinâmica [style.O-QUER-MODIFICAR]=""

# CSS class binding
A ideia é bem parecida com o propriety binding do style

# @Input 
Passar dados para os componetes filhos, repassando algum dado do componente pai para o componente filho. Ter um único componente que vai ter os seus valores dinâmicos e esses valores serão passados apartir do componente pai.
No arquivo .ts do pai colocar o @Input e no html do pai, onde está sendo referenciado, colocar o nome dos inputs depois do nome do componente que está sendo referenciado. Exemplo: <app-card [planType]="cardPlanType" [planPrice]="cardPlanPrice"></app-card>

# @Output
Passar dados para o componente pai, partindo do filho , repassando algum dado do componente filho para o componente pai. Tem que fazer um emit de algum valor que quer pegar no componente pai e este valor vai estar alocado na variável $event. No arquivo .ts do filho colocar o @Output e no html do pai, onde está sendo referenciado, colocar o nome dos outputs depois do nome do componente que está sendo referenciado. Exemplo:   <app-card-button (buttonClickerEmmiter)="buttonClicked($event)"></app-card-button>

# Get e Set com @Input
O set é para setar um valor, para receber um valor e alocar o valor que foi recebido em alguma outra variável
O get é para pegar o valor da propriedade

# Two way data binding
Combinação do input e do output, forma de sincronizar com a propriedade do componente, geralmente é utilizada nos elementos de input, irão sempre ter o mesmo valor. Enviar o valor da propriedade para o elemnto de input e depois quando alguma coisa for digitada nesse input, quero enviar este valor digitado para esta mesma propriedade

# Ngif
É uma diretiva estrutural, modifica os elementos do HTML do template, tem que ter uma diretiva estrutural por elemento HTML

# Ngfor
É uma diretiva estrutural, serve para repetir elementos html apartir de uma lista de array, iremos fazer um loop sobre a lista do array e para cada item iremos renderizar um elemento html que especificamos

# Ngstyle
Deixa as coisas mais dinâmicas e consegue especificar várias propriedades de uma vez só, tudo em um mesmo objeto

# Ngclass
Faz o gerenciamento das classess que iremos aplicar a um elemento HTML. Na parte da chave, consegue especificar mais de uma classe

# Pipes 
Classes que possuem uma função que irão transformar um valor no template. pode trazer um valor da classe para o template (html), utilizar o pipe e converter este valor em algumm outro valor, podemos criar pipes - utilizar a mesma lógica em vários elementos e com essa lógica criar o pipe para não repetir o código. @Pipe({}), pode usar várias vezes 

# Templates variables 
Variáveis que criamos no template, no html e servem para acessar as propriedades de um elemento do template, de um template do componente. #nome

# Change Detection
Vai atualizar o template, o html, com os valores das propriedades da classe 

# ViewChild
Ajuda a pegar a instância do elemento html do template do componente, poderemos acessar a esta instancia a partir da classe do componente, podemos pegar um elemento do html para manipular dentro da classe

# ViewChildren
Vai servir para pegar uma lista de elementos do html para poder manipular dentro da classe. Pode usar o método forEach (faz um loop sobre todos os itens que o viewchildren pega), toArray (traz um array de todos os elemnetos pego pelo viewchildren e todos esses elementos fazem referencias aos elementos originais).
Retorna um objeto que possui a lista dos elementos 

# Porque utilizar diretivas
As diretivas permitem encapsular e reutilizar comportamentos em diferentes elementos da aplicação, evitando a duplicação de código e facilitando a manutenção.

Sua utilização proporciona:

- **Reutilização de código:** um mesmo comportamento pode ser aplicado a diferentes elementos e componentes.
- **Separação de responsabilidades:** mantém os componentes focados em suas funcionalidades principais.
- **Manutenibilidade:** alterações em um comportamento compartilhado são realizadas em um único lugar.
- **Padronização:** garante comportamentos consistentes em toda a aplicação.
- **Organização:** reduz a complexidade dos componentes e melhora a legibilidade do código.

Dessa forma, as diretivas contribuem para uma arquitetura mais modular, organizada e escalável.

@HostBinding() serve para alterar propriedades ou atributos do elemento que utiliza-la. É uma diretiva de atributo. A recomendação é usar o property binding
@HostListener() fica escutando eventos que acontecem no elemento html que utiliza a diretiva

# Elemente Ref
Irá embrulhar um elemento html do template e com ele teremos acesso direto a esse elemento html, não utiliza o document