# Pezzè & Young — Software Testing and Analysis: Process, Principles and Techniques — Chương 14: Model Based Testing

> Nguồn: `Software Testing and Analysis - Process, Principles and Techniques.pdf` — trang 267–292 (PDF 564 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.267 -->

### Chapter 14

## Model-Based Testing
Models are often used to express requirements, and embed both structure and fault information that can help generate test case specifications. Control flow and data flow testing are based on models extracted from program code. Models can also be extracted from specifications and design, allowing us to make use of additional information about intended behavior. Model-based testing consists in using or deriving models of expected behavior to produce test case specifications that can reveal discrepancies between actual program behavior and the model.

#### Required Background
- Chapter 10
The rationale of systematic approaches to functional testing is a key motivation for the techniques presented in this chapter.
- Chapters 12 and 13
The material on control and data flow graphs is required to understand Section 14.4, but it is not necessary to comprehend the rest of the chapter.

#### Overview
Combinatorial approaches to specification-based testing (Chapter 11) primarily select combinations of orthogonal choices. They can accommodate constraints among choices, but their strength is in systematically distributing combinations of (purportedly) independent choices. The human effort in applying those techniques is primarily in characterizing the elements to be combined and constraints on their combination, often starting from informal or semistructured specifications.
Specifications with more structure can be exploited to help test designers identify input elements, constraints, and significant combinations. The structure may be explicit and available in a specification, for example, in the form of a finite state machine or grammar. It may be derivable from a semiformal model, such as class and object

<!-- p.268 -->
Model-Based Testing diagrams, with some guidance by the designer. Even if the specification is expressed in natural language, it may be worthwhile for the test designer to manually derive one or more models from it, to make the structure explicit and suitable for automatic derivation of test case specifications.
- Models can be expressed in many ways. Formal models (e.g., finite state machines or grammars) provide enough information to allow one to automatically generate test cases. Semiformal models (e.g, class and object diagrams) may require some human judgment to generate test cases. This chapter discusses some of the most common models used to express requirements specifications. Models used for object-oriented design are discussed in Chapter 15.
- Models can provide two kinds of help. They describe the structure of the input space and thus allow test designers to take advantage of work done in software requirements analysis and design. Moreover, discrepancies from the model can be used as an implicit fault model to help identify boundary and error cases.
- The utility of models for generating test cases is an important factor in determining the cost-effectiveness of producing formal or semiformal specifications. The return on investment for model building should be evaluated not only in terms of reduced specification errors and avoided misinterpretation, but also improved effectiveness and reduced effort and cost in test design.

#### Deriving Test Cases from Finite State Machines
Finite state machines are often used to specify sequences of interactions between a system and its environment. State machine specifications in one form or another are common for control and reactive systems, such as embedded systems, communication protocols, menu-driven applications, and threads of control in a system with multiple threads or processes.
- Specifications may be expressed directly as some form of finite state machine. For example, embedded control systems are frequently specified with Statecharts, communication protocols are commonly described with SDL diagrams, and menu driven applications are sometimes modeled with simple diagrams representing states and transitions.
- Sometimes the finite state essence of systems is left implicit in informal specifications. For instance, the informal specification of feature Maintenance of the Chipmunk
Web site given in Figure 14.1 describes a set of interactions between the maintenance system and its environment that can be modeled as transitions through a finite set of process states. The finite state nature of the interaction is made explicit by the finite state machine shown in Figure 14.2. Note that some transitions appear to be labeled by conditions rather than events, but they can be interpreted as shorthand for an event in which the condition becomes true or is discovered (e.g., "lack component" is shorthand for "discover that a required component is not in stock").
- Many control or interactive systems have a potentially infinite set of states. Fortunately, the non-finite state parts of the specification are often simple enough that finite state machines remain a useful model for testing as well as specification. For example, communication protocols are frequently specified using finite state machines, often

<!-- p.269 -->
- Deriving Test Cases from Finite State Machines
Maintenance: The Maintenance function records the history of items undergoing maintenance.
If the product is covered by warranty or maintenance contract, maintenance can be requested either by calling the maintenance toll free number, or through the
Web site, or by bringing the item to a designated maintenance station.
If the maintenance is requested by phone or Web site and the customer is a US or EU resident, the item is picked up at the customer site, otherwise, the customer shall ship the item with an express courier.
If the maintenance contract number provided by the customer is not valid, the item follows the procedure for items not covered by warranty.
If the product is not covered by warranty or maintenance contract, maintenance can be requested only by bringing the item to a maintenance station. The maintenance station informs the customer of the estimated costs for repair. Maintenance starts only when the customer accepts the estimate. If the customer does not accept the estimate, the product is returned to the customer.
Small problems can be repaired directly at the maintenance station. If the maintenance station cannot solve the problem, the product is sent to the maintenance regional headquarters (if in US or EU) or to the maintenance main headquarters (otherwise).
If the maintenance regional headquarters cannot solve the problem, the product is sent to the maintenance main headquarters.
Maintenance is suspended if some components are not available.
Once repaired, the product is returned to the customer.
Figure 14.1: Functional specification of feature Maintenance of the Chipmunk Web site.

<!-- p.270 -->
Model-Based Testing
- NO
- Maintenance request at request by phone or web maintenance station pick up
- [US or EU resident] return
- (no warranty)
- (contract number) or by express courier maintenance station
- (contract number) request at
Wait for
- Maintenance
- Wait for returning
- (no warranty) pick up invalid contract estimate reject estimate
- number costs pick up
- Repair
- Wait for accept
- (maintenance repair completed
- Repaired acceptance estimate station)
unable to repair
- (US or EU resident) lack component (a)
successful repair component arrives (a)
successful repair
- Repair
- Wait for lack component (b)
- (regional component headquarters)
component arrives (b)
unable to lack component (c)
repair unable to repair (not US or EU resident)
- component arrives (c)
- Repair
- (main headquarters)
Figure 14.2: A finite state machine corresponding to functionality Maintenance specified in Figure 14.1

<!-- p.271 -->
- Deriving Test Cases from Finite State Machines
- States numbers refer to

**T-Cover**
- Figure 14.2. For example,
TC-1
- TC-1 represents the path
TC-2
- (0,2), (2,4), (4,1), (1,0).
TC-3
TC-4
Table 14.1: A test suite satisfying the transition coverage criterion with respect to the finite state machine of Figure 14.2 with some extensions that make them not truly finite state. Even a state machine that simply receives a message on one port and then sends the same message on another port is not really finite state unless the set of possible messages is finite, but is often rendered as a finite state machine, ignoring the contents of the exchanged messages.
State-machine specifications can be used both to guide test selection and in construction of an oracle that judges whether each observed behavior is correct. There are many approaches for generating test cases from finite state machines, but most are variations on a basic strategy of checking each state transition. One way to understand this basic strategy is to consider that each transition is essentially a specification of a precondition and postcondition, for example, a transition from state S to state T on stimulus i means "if the system is in state S and receives stimulus i, then after reacting it will be in state T." For instance, the transition labeled accept estimate from state
Wait for acceptance to state Repair (maintenance station) of Figure 14.2 indicates that if an item is on hold waiting for the customer to accept an estimate of repair costs, and the customer accepts the estimate, then the item is designated as eligible for repair.
A faulty system could violate any of these precondition, postcondition pairs, so each should be tested. For example, the state Repair (maintenance station) can be arrived at through three different transitions, and each should be checked.
Details of the approach taken depend on several factors, including whether system states are directly observable or must be inferred from stimulus/response sequences, whether the state machine specification is complete as given or includes additional, implicit transitions, and whether the size of the (possibly augmented) state machine is modest or very large.
The transition coverage criterion requires each transition in a finite state model to be traversed at least once. Test case specifications for transition coverage are often
- ∆transition coverage given as state sequences or transition sequences. For example, the test suite T-Cover in Table 14.1 is a set of four paths, each beginning at the initial state, which together cover all transitions of the finite state machine of Figure 14.2. T-Cover thus satisfies the transition coverage criterion.
The transition coverage criterion depends on the assumption that the finite state machine model is a sufficient representation of all the "important" state, for example, that transitions out of a state do not depend on how one reached that state. Although it can be considered a logical flaw, in practice one often finds state machines that exhibit
"history sensitivity," (i.e., the transitions from a state depend on the path by which one reached that state). For example, in Figure 14.2, the transition taken from state Wait for component when the component becomes available depends on how the state was

<!-- p.272 -->
Model-Based Testing entered. This is a flaw in the model — there really should be three distinct Wait for component states, each with a well-defined action when the component becomes available. However, sometimes it is more expedient to work with a flawed state machine model than to repair it, and in that case test suites may be based on more than the simple transition coverage criterion.
- Coverage criteria designed to cope with history sensitivity include single state path coverage, single transition path coverage, and boundary interior loop coverage. Each of these criteria requires execution of paths that include certain subpaths in the FSM.
The single state path coverage criterion requires each subpath that traverses states at most once to be included in a path that is exercised. The single transition path coverage
∆single state path coverage criterion requires each subpath that traverses transitions at most once to be included in a path that is exercised. The boundary interior loop coverage criterion requires each
∆single transition path coverage distinct loop of the state machine to be exercised the minimum, an intermediate, and the maximum or a large number of times1. These criteria may be practical for very small
∆boundary interior loop coverage and simple finite state machine specifications, but since the number of even simple paths (without repeating states) can grow exponentially with the number of states, they are often impractical.
- Specifications given as finite state machines are typically incomplete: They do not include a transition for every possible (state, stimulus) pair. Often the missing transitions are implicitly error cases. Depending on the system, the appropriate interpretation may be that these are don't care transitions (since no transition is specified, the system may do anything or nothing), self transitions (since no transition is specified, the system should remain in the same state), or (most commonly) error transitions that enter a distinguished state and possibly trigger some error-handling procedure. In at least the latter two cases, thorough testing includes the implicit as well as the explicit state transitions. No special techniques are required: The implicit transitions are simply added to the representation before test cases are selected.
- The presence of implicit transitions with a don't care interpretation is typically an implicit or explicit statement that those transitions are impossible (e.g., because of physical constraints). For example, in the specification of the maintenance procedure of Figure 14.2, the effect of event lack of component is specified only for the states that represent repairs in progress because only in those states might we discover a needed is missing.
- Sometimes it is possible to test don't care transitions even if they are believed to be impossible in the fielded system, because the system does not prevent the triggering event from occurring in a test configuration. If it is not possible to produce test cases for the don't care transitions, then it may be appropriate to pass them to other validation or verification activities, for example, by including explicit assumptions in a requirements or specification document that will undergo inspection.
1The boundary interior path coverage was originally proposed for structural coverage of program control flow, and is described in Chapter 12.

<!-- p.273 -->
- Testing Decision Structures

#### Terminology: Predicates and Conditions
- A predicate is a function with a Boolean (True or False) value. When the input argument of the predicate is clear, particularly when it describes some property of the input of a program, we often leave it implicit. For example, the actual representation of account types in an information system might be as three-letter codes, but in a spec- ification we may not be concerned with that representation — we know only that there is some predicate educational-account that is either True or False.
- A basic condition is a single predicate that cannot be decomposed further.
- A complex condition is made up of basic conditions, combined with Boolean con- nectives.
- The Boolean connectives include "and" (∧), "or" (∨), "not" (¬), and several less common derived connectives such as "implies" and "exclusive or."

#### Testing Decision Structures
Specifications are often expressed as decision structures, such as sets of conditions on input values and corresponding actions or results. A model of the decision structure can be used to choose test cases that may reveal discrepancies between the decisions actually made in the code and the intended decision structure.
The example specification of Figure 14.3 describes outputs that depend on type of account (either educational, or business, or individual), amount of current and yearly purchases, and availability of special prices. These can be considered as Boolean conditions, for example, the condition educational account is either true or false (even if the type of account is actually represented in some other manner). Outputs can be described as Boolean expressions over the inputs, for example, the output no discount can be associated with the Boolean expression
- ( individual account
- ∧¬ current purchase > tier 1 individual threshold
- ∧¬ special offer price < individual scheduled price
)
- ∨
- ( business account
- ∧¬ current purchase > tier 1 business threshold
- ∧¬ current purchase > tier 1 business yearly threshold
- ∧¬ special offer price < business scheduled price
)
When functional specifications can be given as Boolean expressions, we can apply any of the condition testing approaches described in Chapter 12, Section 12.4. A good test suite should at least exercise all elementary conditions occurring in the expression.
For simple conditions we might derive test case specifications for all possible combinations of truth values of the elementary conditions. For complex formulas, when testing all 2n combinations of n elementary conditions is apt to be too expensive, the modified decision/condition coverage criterion (page 12.4) derives a small set of test conditions such that each elementary condition independently affects the outcome.
We can produce different models of the decision structure of a specification depending on the original specification and on the technique we want to use for deriving

<!-- p.274 -->
Model-Based Testing
Pricing: The pricing function determines the adjusted price of a configuration for a particular
- customer. The scheduled price of a configuration is the sum of the scheduled price of the model and the scheduled price of each component in the configuration. The adjusted price is either the scheduled price, if no discounts are applicable, or the scheduled price less any applicable discounts.
- There are three price schedules and three corresponding discount schedules, Business,
- Educational, and Individual. The Business price and discount schedules apply only if the order is to be charged to a business account in good standing. The Educational price and discount schedules apply to educational institutions. The Individual price and discount schedules apply to all other customers. Account classes and rules for establishing business and educational accounts are described further in [. . . ].
- A discount schedule includes up to three discount levels, in addition to the possibility of
- "no discount." Each discount level is characterized by two threshold values, a value for the current purchase (configuration schedule price) and a cumulative value for purchases over the preceding 12 months (sum of adjusted price).
Educational prices The adjusted price for a purchase charged to an educational account in good
- standing is the scheduled price from the educational price schedule. No further discounts apply.
Business account discounts Business discounts depend on the size of the current purchase as
- well as business in the preceding 12 months. A tier 1 discount is applicable if the sched- uled price of the current order exceeds the tier 1 current order threshold, or if total paid invoices to the account over the preceding 12 months exceeds the tier 1 year cumulative value threshold. A tier 2 discount is applicable if the current order exceeds the tier 2 cur- rent order threshold, or if total paid invoices to the account over the preceding 12 months exceeds the tier 2 cumulative value threshold. A tier 2 discount is also applicable if both the current order and 12 month cumulative payments exceed the tier 1 thresholds.
Individual discounts Purchase by individuals and by others without an established account in
- good standing is based on current value alone (not on cumulative purchases). A tier 1 individual discount is applicable if the scheduled price of the configuration in the current order exceeds the tier 1 current order threshold. A tier 2 individual discount is applicable if the scheduled price of the configuration exceeds the tier 2 current order threshold.
Special-price nondiscountable offers Sometimes a complete configuration is offered at a spe-
- cial, non-discountable price. When a special, nondiscountable price is available for a configuration, the adjusted price is the nondiscountable price or the regular price after any applicable discounts, whichever is less.
Figure 14.3: The functional specification of feature Pricing of the Chipmunk Web site.

<!-- p.275 -->
- Testing Decision Structures test cases. If the original specification is expressed informally as in Figure 14.3, we can transform it into either a Boolean expression, a graph, or a tabular model before applying a test case generation technique.
Techniques for deriving test case specifications from decision structures were originally developed for graph models, and in particular cause-effect graphs, which have been used since the early 1970s. Cause-effect graphs are tedious to derive and do not scale well to complex specifications. Tables, on the other hand, are easy to work with and scale well.
The rows of a decision table represent basic conditions, and columns represent combinations of basic conditions. The last row of the table indicates the expected outputs for each combination. Cells of the table are labeled either True, False, or don't care (usually written –), to indicate the truth value of the basic condition. Thus, each column is equivalent to a logical expression joining the required values (negated, in the case of False entries) and omitting the basic conditions with don't care values.2
Decision tables can be augmented with a set of constraints that limit the possible combinations of basic conditions. A constraint language can be based on Boolean logic. Often it is useful to add some shorthand notations for common combinations such as at-most-one(C1, ..., Cn) and exactly-one(C1, ..., Cn), which are tedious to express with the standard Boolean connectives.
Figure 14.4 shows the decision table for the functional specification of feature pricing of the Chipmunk Web site presented in Figure 14.3.
The informal specification of Figure 14.3 identifies three customer profiles: educational, business, and individual. Figure 14.4 has only rows Educational account (EduAc) and Business account (BusAc).
- The choice individual corresponds to the combination False, False for choices EduAc and BusAc, and is thus redundant. The informal specification of Figure 14.3 indicates different discount policies depending on the relation between the current purchase and two progressive thresholds for the current purchase and the yearly cumulative purchase. These cases correspond to rows
3 through 6 of Figure 14.4. Conditions on thresholds that do not correspond to individual rows in the table can be defined by suitable combinations of values for these rows.
Finally, the informal specification of Figure 14.3 distinguishes the cases in which special offer prices do not exceed either the scheduled or the tier 1 or tier 2 prices. Rows
7 through 9 of the table, suitably combined, capture all possible cases of special prices without redundancy.
Constraints formalize the compatibility relations among different basic conditions listed in the table. For example, a cumulative purchase exceeding threshold tier 2 also exceeds threshold tier 1.
The basic condition adequacy criterion requires generation of a test case specifi-
- Don't care entries of the table can be filled out cation for each column in the table.
- ∆basic condition coverage arbitrarily, as long as constraints are not violated.
The compound condition adequacy criterion requires a test case specification for each combination of truth values of basic conditions.
- The compound condition ade-
- ∆compound condition
2The set of columns sharing a label is therefore equivalent to a logical expression in sum-of-products
- coverage form.

<!-- p.276 -->
Model-Based Testing
- Education
- Individual
EduAc
- T
- T
- F
- F
- F
- F
- F
- F
BusAc
- F
- F
- F
- F
- F
- F
CP > CT1
- F
- F
- T
- T
YP > YT1
CP > CT2
- F
- F
- T
- T
YP > YT2
SP > Sc
- F
- T
- F
- T
SP > T1
- F
- T
SP > T2
- F
- T
Out
- Edu
- SP
- ND
- SP
- T1
- SP
- T2
- SP
- Business
EduAc
BusAc
- T
- T
- T
- T
- T
- T
- T
- T
- T
- T
- T
- T
CP > CT1
- F
- F
- T
- T
- F
- F
- T
- T
YP > YT1
- F
- F
- F
- F
- T
- T
- T
- T
CP > CT2
- F
- F
- T
- T
YP > YT2
- F
- F
- T
- T
SP > Sc
- F
- T
SP > T1
- F
- T
- F
- T
SP > T2
- F
- T
- F
- T
- F
- T
Out
- ND
- SP
- T1
- SP
- T1
- SP
- T2
- SP
- T2
- SP
- T2
- SP
Constraints
- at-most-one(YP < YT1, YP > YT2)
at-most-one(EduAc, BusAc)
YP > YT2 ⇒YP > YT1
- at-most-one(CP < CT1, CP > CT2)
CP > CT2 ⇒CP > CT1
- at-most-one(SP < T1, SP > T2)
SP > T2 ⇒SP > T1
Abbreviations
EduAc
- Educational account
- Edu
- Educational price
BusAc
- Business account
- ND
- No discount
CP > CT1
- Current purchase greater than threshold 1
- T1
- Tier 1
YP > YT1
- Year cumulative purchase greater than threshold 1
- T2
- Tier 2
CP > CT2
- Current purchase greater than threshold 2
- SP
- Special Price
YP > YT2
- Year cumulative purchase greater than threshold 2
SP > Sc
- Special Price better than scheduled price
SP > T1
- Special Price better than tier 1
SP > T2
- Special Price better than tier 2
Figure 14.4: A decision table for the functional specification of feature Pricing of the
Chipmunk Web site of Figure 14.3.

<!-- p.277 -->
- Testing Decision Structures quacy criterion generates a number of cases exponential in the number of basic conditions (2n combinations for n conditions) and can thus be applied only to small sets of basic conditions.
For the modified condition/decision adequacy criterion (MC/DC), each column in the table represents a test case specification. In addition, for each of the original columns, MC/DC generates new columns by modifying each of the cells containing
True or False. If modifying a truth value in one column results in a test case specifi-
- ∆modified condi- tion/decision cation consistent with an existing column (agreeing in all places where neither is don't
- coverage care), the two test cases are represented by one merged column, provided they can be merged without violating constraints.
The MC/DC criterion formalizes the intuitive idea that a thorough test suite would not only test positive combinations of values — combinations that lead to specified outputs — but also negative combinations of values — combinations that differ from the specified ones — thus, they should produce different outputs, in some cases among the specified ones, in some other cases leading to error conditions.
Applying MC/DC to column 1 of Figure 14.4 generates two additional columns:
one for Educational Account = False and Special Price better than scheduled price
= False, and the other for Educational Account = True and Special Price better than scheduled price = True. Both columns are already in the table (columns 3 and 2, respectively) and thus need not be added.
Similarly, from column 2, we generate two additional columns corresponding to
Educational Account = False and Special Price better than scheduled price = True, and Educational Account = True and Special Price better than scheduled price = False, also already in the table.
Generation of a new column for each possible variation of the Boolean values in the columns, varying exactly one value for each new column, produces 78 new columns,
21 of which can be merged with columns already in the table. Figure 14.5 shows a table obtained by suitably joining the generated columns with the existing ones. Many don't care cells from the original table are assigned either True or False values, to allow merging of different columns or to obey constraints. The few don't-care entries left can be set randomly to obtain a complete test case.
There are many ways of merging columns that generate different tables. The table in Figure 14.5 may not be the optimal one — the one with the fewest columns. The objective in test design is not to find an optimal test suite, but rather to produce a cost effective test suite with an acceptable trade-off between the cost of generating and executing test cases and the effectiveness of the tests.
The table in Figure 14.5 fixes the entries as required by the constraints, while the initial table in Figure 14.4 does not. Keeping constraints separate from the table corresponding to the initial specification increases the number of don't care entries in the original table, which in turn increases the opportunity for merging columns when generating new cases with the MC/DC criterion. For example, if business account (BusAc)
= False, the constraint at-most-one(EduAc, BusAc) can be satisfied by assigning either
True or False to entry educational account. Fixing either choice prematurely may later make merging with a newly generated column impossible.

<!-- p.278 -->
Model-Based Testing
EduAc
T
T
- F
- F
- F
- F
- F
- F
- F
- F
- F
- F
- F
- F
- F
BusAc
F
F
- F
- F
- F
- F
- F
- F
- T
- T
- T
- T
- T
- T
- T
CP > CT1
T
T
- F
- F
- T
- T
- T
- T
- F
- F
- T
- T
- F
- F
- T
YP > YT1
F
- F
- F
- T
- T
- F
- F
- F
- F
- T
- T
- T
CP > CT2
F
F
- F
- F
- F
- F
- T
- T
- F
- F
- F
- F
- F
- F
- F
YP > YT2
- F
- F
- F
SP > Sc
F
T
- F
- T
- F
- T
- F
- T
- F
- F
- T
SP > T1
F
T
- F
- T
- F
- T
- F
- T
- F
- T
- F
- T
- F
- T
- F
SP > T2
F
- F
- F
- F
- T
- F
- F
- F
- F
Out
Edu
SP
- ND
- SP
- T1
- SP
- T2
- SP
- ND
- SP
- T1
- SP
- T1
- SP
- T2
EduAc
F
F
- F
- F
- F
- T
- T
- T
- T
- F
BusAc
T
T
- T
- T
- T
- F
- F
- F
- F
- F
- F
CP > CT1
T
T
- T
- F
- F
- F
- F
- T
- F
YP > YT1
T
F
- F
- T
- T
- T
- T
- T
CP > CT2
F
T
- T
- F
- F
- F
- F
- T
- T
- F
- F
YP > YT2
F
- T
- T
- F
- T
- F
SP > Sc
T
- T
- T
- F
- T
SP > T1
T
F
- T
- F
- T
- F
- T
- T
- T
SP > T2
T
F
- T
- F
- T
- F
- F
- F
- T
- T
Out
SP
T2
- SP
- T2
- SP
- Edu
- SP
- Edu
- SP
- SP
- SP

**Abbreviations**
EduAc
Educational account
- Edu
- Educational price
BusAc
Business account
- ND
- No discount
CP > CT1
Current purchase greater than threshold 1
- T1
- Tier 1
YP > YT1
Year cumulative purchase greater than threshold 1
- T2
- Tier 2
CP > CT2
Current purchase greater than threshold 2
- SP
- Special Price
YP > YT2
Year cumulative purchase greater than threshold 2
SP > Sc
Special Price better than scheduled price
SP > T1
Special Price better than tier 1
SP > T2
Special Price better than tier 2
Figure 14.5: The set of test cases generated for feature Pricing of the Chipmunk Web site applying the modified adequacy criterion.

<!-- p.279 -->
- Deriving Test Cases from Control and Data Flow Graphs

#### Deriving Test Cases from Control and Data Flow

#### Graphs
Functional specifications are seldom given as control or data flow graphs, but sometimes they describe a set of mutually dependent steps to be executed in a given (partial)
order, and can thus be modeled with flow graphs.
The specification in Figure 14.6 describes the Chipmunk functionality that prepares orders for shipping. The specification indicates a set of steps to check the validity of fields in the order form. Type and validity of some of the values depend on other fields in the form. For example, shipping methods are different for domestic and international customers, and payment methods depend on customer type.
The informal specification in Figure 14.6 can be modeled with a control flow graph, where the nodes represent computations and branches represent control flow consistent with the dependencies among computations, as illustrated in Figure 14.7. Given a control or a data flow graph model, we can generate test case specifications using the criteria originally devised for structural testing and described in Chapters 12 and 13.
Control flow testing criteria require test cases that exercise all elements of a particular kind in a graph model. The node adequacy criterion requires each node to be exercised at least once, and corresponds to statement testing.
- It is easy to verify that
- ∆node adequacy criterion test suite T-node in Figure 14.8, consisting of test case specifications TC-1 and TC2, causes all nodes of the control flow graph of Figure 14.7 to be traversed, and thus
T-node satisfies the node adequacy criterion.
The branch adequacy criterion requires each branch to be exercised at least once:
each edge of the graph must be traversed by at least one test case. Test suite T-branch
- ∆branch adequacy (Figure 14.9) covers all branches of the control flow graph of Figure 14.7 and thus
- criterion satisfies the branch adequacy criterion.
In principle, other test adequacy criteria described in Chapters 12 and 13 can be applied to more complex control structures derived from specifications, such as loops.
A good functional specification should rarely result in a complex control structure, but data flow testing may be useful at a much coarser structure (e.g., to test interaction of transactions through a database).

#### Deriving Test Cases from Grammars
Functional specifications for complex documents or domain-specific notations, as well as for conventional compilers and interpreters, are often structured as an annotated grammar or set of regular expressions. Test suites can be systematically derived from these grammatical structures.
The informal specification of the Chipmunk Web site advanced search, shown in
Figure 14.10, defines the syntax of a search pattern. Not surprisingly, this specification can easily be expressed as a grammar. Figure 14.11 expresses the specification as a grammar in Backus Naur Form (BNF).
A second example is given in Figure 14.12, which specifies a product configuration of the Chipmunk Web site. In this case, the syntactic structure of product configuration

<!-- p.280 -->
Model-Based Testing
Process shipping order: The Process shipping order function checks the validity of
- orders and prepares the receipt.
- A valid order contains the following data: cost of goods If the cost of goods is less than the minimum processable order
- (MinOrder), then the order is invalid. shipping address The address includes name, address, city, postal code, and country.
preferred shipping method If the address is domestic, the shipping method must be either land freight, or expedited land freight, or overnight air. If the address is international, the shipping method must be either air freight or expedited air freight; a shipping cost is computed based on address and shipping method.
type of customer A customer can be individual, business, or educational.
preferred method of payment Individual customers can use only credit cards, while business and educational customers can choose between credit card and invoice.
card information If the method of payment is credit card, fields credit card number, name on card, expiration date, and billing address, if different from shipping address, must be provided. If credit card information is not valid, the user can either provide new data or abort the order.
- The outputs of Process shipping order are validity Validity is a Boolean output that indicates whether the order can be processed.
total charge The total charge is the sum of the value of goods and the computed shipping costs (only if validity = true).
payment status If all data are processed correctly and the credit card informa- tion is valid or the payment method is by invoice, payment status is set to valid, the order is entered, and a receipt is prepared; otherwise validity = false.
Figure 14.6: Functional specification of the feature Process shipping order of the Chipmunk Web site.

<!-- p.281 -->
- Deriving Test Cases from Grammars
- Process shipping order
- CostOfGoods < MinOrder no international shipping address domestic preferred shipping method = air
- preferred shipping method = land freight OR freight OR expedited air freight
- expedited land freight OR overnight air calculate international shipping charge
- calculate domestic shipping charge total charge = goods + shipping individual customer no no
- no yes method of payment yes credit card obtain credit card data: number, name on card, expiration date invoice billing address = shipping address no yes no obtain billing address valid credit card information yes no payment status = valid abort order?
- enter order prepare receipt yes invalid order
Figure 14.7: A control flow graph model corresponding to functionality Process shipping order of Figure

<!-- p.282 -->
Model-Based Testing

**T-node**
Case
- Too
- Ship
- Ship
- Cust
- Pay
- Same
- CC small where method type method addr valid
TC-1
- No
- Int
- Air
- Bus
- CC
- No
- Yes
TC-2
- No
- Dom
- Air
- Ind
- CC
- No (abort)

**Abbreviations:**
- CostOfGoods < MinOrder ?
Too small
Ship where
- Shipping address, Int = international, Dom = domestic
Ship how
- Air = air freight, Land = land freight
Cust type
- Bus = business, Edu = educational, Ind = individual
Pay method
- CC = credit card, Inv = invoice
Same addr
- Billing address = shipping address ?
CC Valid
- Credit card information passes validity check?
Figure 14.8: Test suite T-node, comprising test case specifications TC-1 and TC-2, exercises each of the nodes in a control flow graph model of the specification in Figure 14.6.

**T-branch**
Case
- Too
- Ship
- Ship
- Cust
- Pay
- Same
- CC small where method type method addr valid
TC-1
- No
- Int
- Air
- Bus
- CC
- No
- Yes
TC-2
- No
- Dom
- Land
TC-3
- Yes
TC-4
- No
- Dom
- Air
TC-5
- No
- Int
- Land
TC-6
- No
- Edu
- Inv
TC-7
- No
- CC
- Yes
TC-8
- No
- CC
- No (abort)
TC-9
- No
- CC
- No (no abort)

**Abbreviations:**
- CostOfGoods < MinOrder ?
Too small
Ship where
- Shipping address, Int = international, Dom = domestic
Ship how
- Air = air freight, Land = land freight
Cust type
- Bus = business, Edu = educational, Ind = individual
Pay method
- CC = credit card, Inv = invoice
Same addr
- Billing address = shipping address ?
CC Valid
- Credit card information passes validity check?
Figure 14.9: Test suite T-branch exercises each of the decision outcomes in a control flow graph model of the specification in Figure 14.6.

<!-- p.283 -->
- Deriving Test Cases from Grammars
Advanced search: The Advanced search function allows for searching elements in the Web site database.
The key for searching can be:
a simple string, i.e., a simple sequence of characters a compound string, i.e.,
- a string terminated with character *, used as wild character, or
- a string composed of substrings included in braces and separated with com- mas, used to indicate alternatives a combination of strings, i.e., a set of strings combined with the Boolean operators
- NOT, AND, OR, and grouped within parentheses to change the priority of oper- ators.
Examples:
laptop The routine searches for string "laptop"
{DVD*,CD*} The routine searches for strings that start with substring "DVD" or "CD"
- followed by any number of characters.
NOT (C2021*) AND C20* The routine searches for strings that start with substring
- "C20" followed by any number of characters, except substring "21."
Figure 14.10: Functional specification of the feature Advanced search of the Chipmunk
Web site.
⟨search⟩::= ⟨search⟩⟨binop⟩⟨term⟩| not ⟨search⟩| ⟨term⟩
- ::= and
- | or
⟨binop⟩
- ::= ⟨regexp⟩| ( ⟨search⟩)
⟨term⟩
- | *
⟨regexp⟩::= Char ⟨regexp⟩| Char | { ⟨choices⟩}
⟨choices⟩::= ⟨regexp⟩| ⟨regexp⟩, ⟨choices⟩
- Figure 14.11: BNF description of functionality Advanced search

<!-- p.284 -->
Model-Based Testing is described by an XML schema, which defines an element Model of type ProductConfigurationType. XML schemata are essentially a variant of BNF, so it is not difficult to render the schema in the same BNF notation, as shown in Figure 14.11.
- Grammars are well suited to represent inputs of varying and unbounded size, with recursive structures and boundary conditions. These characteristics are not easily addressed with the fixed lists of parameters required by conventional combinatoric techniques described in Chapter 11, or by other model-based techniques presented in this chapter.
∆production coverage criterion
- Generating test cases from grammar specifications is straightforward and can easily be automated. Each test case is a string generated from the grammar. To produce a string, we start from a non terminal symbol and progressively apply productions to substitute substrings for non terminals occurring in the current string, until we obtain a string composed only of terminal symbols.
- In general, we must choose among several applicable production rules at each step.
A simple criterion requires each production to be exercised at least once in producing a set of test cases.
- The number and complexity of the generated test cases depend on the order of application of the productions. If we first apply productions with non terminals on the right-hand side, we generate a smaller set of large test cases. First applying productions with only terminals on the right-hand side generates larger sets of smaller test cases.
An algorithm that favors non terminals applied to the BNF for advanced search of
Figure 14.10, exercises all the productions to generate the single test case
- not Char {*, Char} and (Char or Char)
- The derivation tree for this test case is given in Figure 14.14. It shows that each production of the BNF is exercised at least once.
∆boundary condition
- The simple production coverage criterion is subsumed by a richer criterion that grammar-based applies boundary conditions on the number of times each recursive production is apcriterion plied successively. To generate test cases for boundary conditions we need to choose a minimum and maximum number of applications of each recursive production and then generate a test case for the minimum, maximum, one greater than minimum and one smaller than maximum. The approach is essentially similar to boundary interior path testing of program loops (see Section 12.5 of Chapter 12, page 222), where the "loop"
in this case is in repeated applications of a production.
- To apply the boundary condition criterion, we need to annotate recursive productions with limits. Names and limits are shown in Figure 14.15, which extends the grammar of Figure 14.13. Alternatives within compound productions are broken out into individual productions. Production names are added for reference, and limits are added to recursive productions. In the example of Figure 14.15, the limit of productions compSeq1 and optCompSeq1 is set to 16; we assume that each model can have at most 16 required and 16 optional components.
- The boundary condition grammar-based criterion would extend the minimal set by adding test cases that cover the following choices:
- zero required components (compSeq1 applied 0 times)
- one required component (compSeq1 applied 1 time)

<!-- p.285 -->
- Deriving Test Cases from Grammars
- <?xml version="1.0" encoding="ISO-8859-1" ?>
- <xsd:schema xmlns:xsd="http://www.w3.org/2000/08/XMLSchema">
- <xsd:annotation>
- <xsd:documentation>
- Chipmunk Computers - Product Configuration Schema
- Copyright 2001 D. Seville, Chipmunk Computers Inc.
- </xsd:documentation>
- </xsd:annotation>
- <xsd:element name="Model" type="ProductConfigurationType"/>
- <xsd:complexType name="ProductConfigurationType">
- <xsd:attribute name="modelNumber" type="xsd:string" use="required"/>
- <xsd:element name="Component" minoccurs="0" maxoccurs="unbounded">
- <xsd:sequence>
- <xsd:element name="ComponentType" type="string"/>
- <xsd:element name="ComponentValue" type="string"/>
- </xsd:sequence>
- </xsd:element>
- <xsd:element name="OptionalComponent" minoccurs="0" maxoccurs="unbounded">
- <xsd:element name="ComponentType" type="string"/>
- </xsd:element>
- </xsd:complexType>
- </xsd:schema>
Figure 14.12: An XML schema description of a Product configuration on the Chipmuk Web site. Items are enclosed in matching tags (⟨tag⟩text ⟨/tag⟩) or incorporated in a self-terminating tag (⟨tag attribute="value" /⟩). The schema describes type ProductConfigurationType as a tuple composed of a required field modelNumber of type string; a set (possibly empty) of Components, each of which is composed of two string-valued fields ComponentType and ComponentValue; and a possibly empty set of OptionalComponents, each of which is composed of a single string-valued
ComponentType.

<!-- p.286 -->
Model-Based Testing
⟨Model⟩
- ::= ⟨modelNumber⟩⟨compSequence⟩⟨optCompSequence⟩
- ::= ⟨Component⟩⟨compSequence⟩| empty
⟨compSequence⟩
- ::= ⟨OptionalComponent⟩⟨optCompSequence⟩| empty
⟨optCompSequence⟩
⟨Component⟩
- ::= ⟨ComponentType⟩⟨ComponentValue⟩
⟨OptionalComponent⟩::= ⟨ComponentType⟩
- ::= string
⟨modelNumber⟩
- ::= string
⟨ComponentType⟩
- ::= string
⟨ComponentValue⟩
- Figure 14.13: BNF description of Product configuration.
- <search>
- <search> <binop> <term> not <search> and
- (<search>)
- <term>
- <search> <binop> <term>
- <regexp>
- <term> or
- <regexp>
- <regexp>
- Char
- Char <regexp>
- {<choices>}
- Char
- <regexp> , <choices>
- <regexp>
- *
- Char
Figure 14.14: The derivation tree of a test case for functionality Advanced Search derived from the BNF specification of Figure 14.11.

<!-- p.287 -->
- Deriving Test Cases from Grammars
- ⟨Model⟩
- ::= ⟨modelNumber⟩⟨compSequence⟩⟨optCompSequence⟩
Model
- ⟨compSequence⟩
- ::= ⟨Component⟩⟨compSequence⟩ compSeq1 limit=16
- ::= empty
- ⟨compSequence⟩ compSeq2
- ⟨optCompSequence⟩
- ::= ⟨OptionalComponent⟩⟨optCompSequence⟩ optCompSeq1 limit=16
- ::= empty
- ⟨optCompSequence⟩ optCompSeq2
- ⟨Component⟩
- ::= ⟨ComponentType⟩⟨ComponentValue⟩
Comp
- ⟨OptionalComponent⟩::= ⟨ComponentType⟩
OptComp
- ::= string
- ⟨modelNumber⟩ modNum
- ::= string
- ⟨ComponentType⟩
CompTyp
- ::= string
- ⟨ComponentValue⟩
CompVal
Figure 14.15: The BNF description of Product Configuration extended with production names and limits.
- fifteen required components (compSeq1 applied n−1 times)
- sixteen required components (compSeq1 applied n times)
- zero optional components (optCompSeq1 applied 0 times)
- one optional component (optCompSeq1 applied 1 time)
- fifteen optional components (optCompSeq1 applied n−1 times)
- sixteen optional components (optCompSeq1 applied n times)
- ∆probabilistic
Probabilistic grammar-based criteria assign probabilities to productions, indicating
- grammar-based criteria which production to select at each step to generate test cases. Unlike names and limits, probabilities are attached to grammar productions as a separate set of annotations. We can generate several sets of test cases from the same grammar with different sets of probabilities, called "seeds." Figure 14.16 shows a sample seed for the grammar that specifies the product configuration functionality of the Chipmunk Web site presented in Figure 14.15.
Probabilities are interpreted as weights that determine how frequently each production is used to generate a test case. The equal weight for compSeq1 and optCompSeq1 in Figure 14.16 indicates that test cases are generated by balancing use of these two productions; they contain approximately the same number of required and optional components. Weight 0 disables the productions, which are then applied only when application of competing productions reaches the limit indicated in the grammar.

<!-- p.288 -->
Model-Based Testing
- weight
- Model weight compSeq1 weight compSeq2 weight optCompSeq1 weight optCompSeq2 weight
- Comp weight
- OptComp weight modNum weight
- CompTyp weight
- CompVal
Figure 14.16: Sample seed probabilities for BNF productions of Product configuration.

#### Open Research Issues
As long as there have been models of software, there has been model-based testing.
A recent and ongoing ferment of activity in model-based testing is partly the result of wider use of models throughout software development. Ongoing research will certainly include test design based on software architecture, domain-specific models, and models of emerging classes of systems such as service-oriented architectures and adaptive systems, as well as additional classes of systems and models that we cannot yet anticipate.
- As well as following the general trend toward greater use of models in development, though, research in model-based testing reflects greater understanding of the special role that models of software can play in test design and in combining conventional testing with analysis. A model is often the best way — perhaps the only way
— to divide one property to be verified into two, one part that is best verified with static analysis and another part that is best verified with testing. Conformance testing of all kinds exploits models in this way, focusing analysis techniques where they are most necessary (e.g., nondeterministic scheduling decisions in concurrent software)
and using testing to cost-effectively verify consistency between model and program.
- Models are also used to specify and describe system structure at levels of organization beyond those that are directly accommodated in conventional programming languages (e.g., components and subsystems). Analysis, and to a lesser extent testing, have been explicit concerns in development of architecture description languages. Still there remains a divide between models developed primarily for people to communicate and record design decisions (e.g., UML) and models developed primarily for verification (e.g., various FSM notations). Today we see a good deal of research re-purposing design models for test design, which involves adding or disambiguating the semantics of notations intended for human communication. A challenge for future design notations is to provide a better foundation for analysis and testing without sacrificing the characteristics that make them useful for communicating and recording design decisions.
- An important issue in modeling, and by extension in model-based testing, is how

<!-- p.289 -->
- Deriving Test Cases from Grammars to use multiple model "views" to together form a comprehensive model of a program.
More work is needed on test design that uses more than one modeling view, or on the potential interplay between test specifications derived from different model views of the same program.
As with many other areas of software testing and analysis, more empirical research is also needed to characterize the cost and effectiveness of model-based testing approaches. Perhaps even more than in other areas of testing research, this is not only a matter of carrying out experiments and case studies, but is at least as much a matter of understanding how to pose questions that can be effectively answered by experiments and whose answers generalize in useful ways.

#### Further Reading
Myers' classic text [Mye79] describes a number of techniques for testing decision structures.
- Richardson, O'Malley, and Tittle [ROT89] and Stocks and Carrington
[SC96] among others attempt to generate test cases based on the structure of (formal)
specifications. Beizer's Black Box Testing [Bei95] is a popular presentation of techniques for testing based on control and data flow structure of (informal) specifications.
Test design based on finite state machines has long been important in the domain of communication protocol development and conformance testing; Fujiwara, von
Bochmann, Amalou, and Ghedamsi [FvBK+91] is a good introduction. Gargantini and Heitmeyer [GH99] describe a related approach applicable to software systems in which the finite state machine is not explicit but can be derived from a requirements specification.
Generating test suites from context-free grammars is described by Celentano et al. [CCD+80] and apparently goes back at least to Hanford's test generator for an
IBM PL/I compiler [Han70]. The probabilistic approach to grammar-based testing is described by Sirer and Bershad [SB99], who use annotated grammars to systematically generate tests for Java virtual machine implementations.
Heimdahl et al. [HDW04] provide a cautionary note regarding how naive modelbased testing can go wrong, while a case study by Pretschner et al. [PPW+05] suggests that model based testing is particularly effective in revealing errors in informal specifications.

#### Related Topics
Readers interested in testing based on finite state machines may proceed to Chapter 15, in which finite state models are applied to testing object-oriented programs.

<!-- p.290 -->
Model-Based Testing

#### Exercises
14.1. Derive sets of test cases for functionality Maintenance from the FSM specifica-
- tion in Figure 14.2.
- (a) Derive a test suite that satisfies the Transition Coverage criterion.
- (b) Derive a test suite that satisfies the Single State Path Coverage criterion.
- (c) Indicate at least one element of the program that must be covered by a test suite satisfying the Single Transition Path Coverage, but need not be cov- ered by a test suite that satisfies the Single State Path Coverage criterion.
- Derive a test case that covers that element.
- (d) Describe at least one element that must be covered by a test suite that satis- fies both the Single Transition Path Coverage and Boundary Interior Loop
- Coverage criteria, but need not be covered by a test suite that satisfies the
- Transition Coverage and Single State Path Coverage criteria. Derive a test case that covers that element.
14.2. Discuss how the test suite derived for functionality Maintenance applying Tran-
- sition Coverage to the FSM specification of Figure 14.2 (Exercise 14.1) must be modified under the following assumptions.
- (a) How must it be modified if the implicit transitions ar error conditions?
- (b) How must it be modified if the implicit transitions are self-transitions?
14.3. Finite state machine specifications are often augumented with variables that may
- be tested and changed by state transitions. The same system can often be de- scribed by a machine with more or fewer states, depending on how much in- formation is represented by the states themselves and how much is represented by extra variables. For example, in Figure 5.9 (page 69), the state of the buffer
- (empty or not) is represented directly by the states, but we could also represent that information with a variable empty and merge states Empty buffer and Within line of the finite state machine into a single Gathering state to obtain a more compact finite state machine, as in this diagram:

<!-- p.291 -->
- Deriving Test Cases from Grammars
- NO
- Maintenance
- Req. no warr.
- Req. Phone/web
- Maint
- Wait for
- Req. Maint/courier
- (no warranty) pick up
- Est. costs
- Pick up
- Repair
- Repair
- Wait for
- (maint.
- (maintenance acceptance station)
station)
accept
- Lack cmp reject unable to rep.
unable to rep.
- Invalid No.
- Repair compl.
- Repair
- Wait for
- Repair
- Wait for
- (maint.
- Maint
- Repair returning
- Repaired
- (regional component station)
- (no warranty)
- (main head) head)
- Pick up
- Lack cmp
- Succ. Rep.
- Cmp arroves
- Cmp arrives return
- Cmp arrives
- NO
- Succ. Rep.
- Maintenance
- Wait for
- Repaired unable to rep.
component
- Repair
- Repair
- Repair
- NO
- (maint.
- (regional
- (main head)
- Maintenance station)
head)
- Repair
- Repaired
- (main head)
For the following questions, consider only scalar variables with a limited set of possible values, like the Boolean variable empty in the example.
- (a) How can we systematically transform a test case for one version of the specification into a test suite for the other? Under what conditions is this transformation possible? Consider transformation in both directions, merg- ing states by adding variables and splitting states to omit variables.
- (b) If a test suite satisfies the transition coverage criterion for the version with more states, will a corresponding test suite (converting each test case as you described in part (a)) necessarily satisfy the transition coverage criterion for the version with a suite that satisfies the transition coverage criterion for the version with fewer states?
- (c) Conversely, if a test suite satisfies the transition coverage criterion for the version of the specification with fewer states, will a corresponding test suite
- (converted as you described in part (a)) necessarily satisfy the transition coverage criterion for the version with more states?
- (d) How might you combine transition coverage with decision structure test- ing methods to select test suites independently from the information coded explicitly in the states or implicitly in the state variable?

<!-- p.292 -->
Model-Based Testing
