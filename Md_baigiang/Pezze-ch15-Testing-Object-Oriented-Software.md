# Pezzè & Young — Software Testing and Analysis: Process, Principles and Techniques — Chương 15: Testing Object Oriented Software

> Nguồn: `Software Testing and Analysis - Process, Principles and Techniques.pdf` — trang 293–334 (PDF 564 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.293 -->

### Chapter 15

## Testing Object-Oriented

## Software
Systematic testing of object-oriented software is fundamentally similar to systematic testing approaches for procedural software: We begin with functional tests based on specification of intended behavior, add selected structural test cases based on the software structure, and work from unit testing and small-scale integration testing toward larger integration and then system testing. Nonetheless, the differences between procedural software and object-oriented software are sufficient to make specialized techniques appropriate.

#### Required Background
- Chapters 11, 12, 13, and 14
This chapter builds on basic functional, structural, and model-based testing techniques, including data flow testing techniques. Some basic techniques, described more thoroughly in earlier chapters, are recapped very briefly here to provide flexibility in reading order.
- Chapter 5
Many of the techniques described here employ finite state machines for modeling object state.

#### Overview
Object-oriented software differs sufficiently from procedural software to justify reconsidering and adapting approaches to software test and analysis. For example, methods in object-oriented software are typically shorter than procedures in other software, so faults in complex intraprocedural logic and control flow occur less often and merit less attention in testing. On the other hand, short methods together with encapsulation of object state suggest greater attention to interactions among method calls, while

<!-- p.294 -->
Testing Object-Oriented Software polymorphism, dynamic binding, generics, and increased use of exception handling introduce new classes of fault that require attention.
- Some traditional test and analysis techniques are easily adapted to object-oriented software. For example, code inspection can be applied to object-oriented software much as it is to procedural software, albeit with different checklists. In this chapter we will be concerned mostly with techniques that require more substantial revision (like conventional structural testing techniques) and with the introduction of new techniques for coping with problems associated with object-oriented software.

#### Issues in Testing Object-Oriented Software
The characteristics of object-oriented software that impact test design are summarized in the sidebar on page 273 and discussed in more detail below.
- The behavior of object-oriented programs is inherently stateful: The behavior of state-dependent behavior a method depends not only on the parameters passed explicitly to the method, but also on the state of the object. For example, method CheckConfiguration() of class Model, shown in Figure 15.1, returns True or False depending on whether all components are bound to compatible slots in the current object state.
- In object-oriented programs, public and private parts of a class (fields and methencapsulation ods) are distinguished. Private state and methods are inaccessible to external entities, which can only change or inspect private state by invoking public methods.1 For example, the instance variable modelID of class Model in Figure 15.1 is accessible by external entities, but slots and legalConfig are accessible only within methods of the same class. The constructor Model() and the method checkConfiguration() can be used by external entities to create new objects and to check the validity of the current configuration, while method openDB() can be invoked only by methods of this class.
- Encapsulated information creates new problems in designing oracles and test cases.
Oracles must identify incorrect (hidden) state, and test cases must exercise objects in different (hidden) states.
- Object-oriented programs include classes that are defined by extending or speinheritance cializing other classes through inheritance. For example, class Model in Figure 15.1 extends class CompositeItem, as indicated in the class declaration. A child class can inherit variables and methods from its ancestors, overwrite others, and add yet others. For example, the class diagram of Figure 15.3 shows that class Model inherits the instance variables sku, units and parts, and methods validItem(), getUnitPrice() and getExtendedPrice(). It overwrites methods getHeightCm(), getWidthCm(), getDepthCm()
and getWeightGm(). It adds the instance variables baseWeight, modelID, heightCm, widthCm, DepthCm, slots and legalConfig, and the methods selectModel(), deselectModel(), addComponent(), removeComponent() and isLegalConfiguration().
1Object-oriented languages differ with respect to the categories of accessibility they provide. For example, nothing in Java corresponds exactly to the "friend" functions in C++ that are permitted to access the private state of other objects. But while details vary, encapsulation of state is fundamental to the objectoriented programming paradigm, and all major object-oriented languages have a construct comparable to
Java's private field declarations.

<!-- p.295 -->
- Issues in Testing Object-Oriented Software

#### Summary: Relevant Characteristics of Object-Oriented Software
- State Dependent Behavior: Testing techniques must consider the state in which methods are invoked. Testing techniques that are oblivious to state (e.g., tradi- tional coverage of control structure) are not effective in revealing state-dependent faults.
- Encapsulation: The effects of executing object-oriented code may include outputs, modification of object state, or both. Test oracles may require access to private
- (encapsulated) information to distinguish between correct and incorrect behav- ior.
- Inheritance: Test design must consider the effects of new and overridden methods on the behavior of inherited methods, and distinguish between methods that require new test cases, ancestor methods that can be tested by reexecuting existing test cases, and methods that do not need to be retested.
- Polymorphism and Dynamic Binding: A single method call may be dynamically bound to different methods depending on the state of the computation. Tests must exercise different bindings to reveal failures that depend on a particular binding or on interactions between bindings for different calls.
- Abstract Classes: Abstract classes cannot be directly instantiated and tested, yet they may be important interface elements in libraries and components. It is necessary to test them without full knowledge of how they may be instantiated.
- Exception Handling: Exception handling is extensively used in modern object- oriented programming. The textual distance between the point where an excep- tion is thrown and the point where it is handled, and the dynamic determination of the binding, makes it important to explicitly test exceptional as well as normal control flow.
- Concurrency: Modern object-oriented languages and toolkits encourage and some- times even require multiple threads of control (e.g., the Java user interface con- struction toolkits AWT and Swing). Concurrency introduces new kinds of pos- sible failures, such as deadlock and race conditions, and makes the behavior of a system dependent on scheduler decisions that are not under the tester's control.

<!-- p.296 -->
Testing Object-Oriented Software
- extends Orders.CompositeItem { public class Model public String modelID;
- // Database key for slots private int baseWeight; // Weight excluding optional components private int heightCm, widthCm, depthCm; // Dimensions if boxed private Slot[] slots;
- // Component slots private boolean legalConfig = false; // memoized result of isLegalConf private static final String NoModel = "NO MODEL SELECTED";
- /** Constructor, which should be followed by selectModel */ public Model(Orders.Order order) { super( order);
modelID = NoModel;
- }
- /** Is the current binding of components to slots a legal
- * configuration? Memo-ize the result for repeated calls */ public boolean isLegalConfiguration() { if (! legalConfig) { checkConfiguration();
- } return legalConfig;
- }
- /** Are all required slots filled with compatible components?
- * It is impossible to assign an incompatible component,
- * so just to check that every required slot is filled.
- */ private void checkConfiguration() { legalConfig = true;
for (int i=0; i < slots.length; ++i) {
- Slot slot = slots[i]; if (slot.required && ! slot.isBound()) { legalConfig = false;
- }
- }
- }
- }
- Figure 15.1: Part of a Java implementation of class Model.

<!-- p.297 -->
- Issues in Testing Object-Oriented Software extends Orders.CompositeItem { public class Model
- /** Bind a component to a slot.
- * @param slotIndex Which slot (integer index)?
- * @param sku
- Key to component database.
- * Choices should be constrained by web interface, so we don't
- * need to be graceful in handling bogus parameters.
- */ public void addComponent(int slotIndex, String sku) {
- Slot slot =slots[slotIndex]; if (componentDB.contains(sku)) {
- Component comp = new Component(order, sku); if (comp.isCompatible(slot.slotID)) { slot.bind(comp);
- // Note this cannot have made the
- // configuration illegal.
- } else { slot.unbind();
legalConfig = false;
- }
- } else { slot.unbind();
legalConfig = false;
- }
- }
- /** Unbind a component from a slot. */ public void removeComponent(int slotIndex) {
- // assert slotIndex in 0..slots.length if (slots[slotIndex].isBound()) { slots[slotIndex].unbind();
- } legalConfig = false;
- }
- }
Figure 15.2: More of the Java implementation of class Model. Because of the way method isLegalConfig is implemented (see Figure 15.1), all methods that modify slots must reset the private variable legalConfig.

<!-- p.298 -->
Testing Object-Oriented Software
- LineItem
- +sku : string
- +units : integer
- +validItem() : boolean
- +getUnitPrice() : integer
- +getExtendedPrice() : integer
- +getHeightCm() : integer
- +getWidthCm() : integer
- +getDepthCm() : integer
- +getWeightGm() : integer
- CompositeItem
- SimpleItem
- +parts : Vector
- +getUnitPrice() : integer
- +getUnitPrice() : integer
- Model
- Component
- -baseWeight : integer
- -weightGm : integer
- +modelID : string
- -heightGm : integer
- -heightCm : integer
- -widthCm : integer
- -widthCm : integer
- -depthCm : integer
- -depthCm : integer
- -slotCompat : string
- -slots : Slot
- +getWeightCm() : integer
- -legalConfig : boolean
- +getHeightCm() : integer
- +selectModel()
- +getWidthCm() : integer
- +deselectModel()
- +getDepthCm() : integer
- +addComponent()
- +isCompatible() : boolean
- +removeComponent()
- +isLegalConfiguration() : boolean
- +getHeightCm() : integer
- +getWidthCm() : integer
- +getDepthCm() : integer
- +getWeightGm() : integer
Figure 15.3: An excerpt from the class diagram of the Chipmunk Web presence that shows the hierarchy rooted in class LineItem.

<!-- p.299 -->
- Issues in Testing Object-Oriented Software
Inheritance brings in optimization issues. Child classes may share several methods with their ancestors. Sometimes an inherited method must be retested in the child class, despite not having been directly changed, because of interaction with other parts of the class that have changed. Many times, though, one can establish conclusively that the behavior of an inherited method is really unchanged and need not be retested. In other cases, it may be necessary to rerun tests designed for the inherited method, but not necessary to design new tests.
Most object-oriented languages allow variables to dynamically change their type,
- polymorphism as long as they remain within a hierarchy rooted at the declared type of the variable.
- dynamic binding
For example, variable subsidiary of method getYTDPurchased() in Figure 15.4 can be dynamically bound to different classes of the Account hierarchy, and thus the invocation of method subsidiary.getYTDPurchased() can be bound dynamically to different methods.
Dynamic binding to different methods may affect the whole computation. Testing a call by considering only one possible binding may not be enough. Test designers need testing techniques that select subsets of possible bindings that cover a sufficient range of situations to reveal faults in possible combinations of bindings.
Some classes in an object-oriented program are intentionally left incomplete and
- abstract classes cannot be directly instantiated. These abstract classes2 must be extended through subclasses; only subclasses that fill in the missing details (e.g., method bodies) can be instantiated. For example, both classes LineItem of Figure 15.3 and Account of Figure 15.4 are abstract.
If abstract classes are part of a larger system, such as the Chipmunk Web presence, and if they are not part of the public interface to that system, then they can be tested by testing all their child classes: classes Model, Component, CompositeItem, and SimpleItem for class LineItem and classes USAccount, UKAccount, JPAccount, EUAccount and OtherAccount for class Account. However, we may need to test an abstract class either prior to implementing all child classes, for example if not all child classes will be implemented by the same engineers in the same time frame, or without knowing all its implementations, for example if the class is included in a library whose reuse cannot be fully foreseen at development time. In these cases, test designers need techniques for selecting a representative set of instances for testing the abstract class.
Exceptions were originally introduced in programming languages independently
- exceptions of object-oriented features, but they play a central role in modern object-oriented programming languages and in object-oriented design methods. Their prominent role in object-oriented programs, and the complexity of propagation and handling of exceptions during program execution, call for careful attention and specialized techniques in testing.
The absence of a main execution thread in object-oriented programs makes them
- concurrency well suited for concurrent and distributed implementations. Although many objectoriented programs are designed for and executed in sequential environments, the design
2Here we include the Java interface construct as a kind of abstract class.

<!-- p.300 -->
Testing Object-Oriented Software
- public abstract class Account {
- /**
- * The YTD Purchased amount for an account is the YTD
- * total of YTD purchases of all customers using this account
- * plus the YTD purchases of all subsidiaries of this account;
- * currency is currency of this account.
- */ public int getYTDPurchased() { if (ytdPurchasedValid) { return ytdPurchased; } int totalPurchased = 0;
for (Enumeration e = subsidiaries.elements() ; e.hasMoreElements(); )
- {
- Account subsidiary = (Account) e.nextElement(); totalPurchased += subsidiary.getYTDPurchased();
- } for (Enumeration e = customers.elements(); e.hasMoreElements(); )
- {
- Customer aCust = (Customer) e.nextElement(); totalPurchased += aCust.getYearlyPurchase();
- } ytdPurchased = totalPurchased;
ytdPurchasedValid = true;
return totalPurchased;
- }
- }
Figure 15.4: Part of a Java implementation of Class Account. The abstract class is specialized by the regional markets served by Chipmunk into USAccount, UKAccount,
JPAccount, EUAccount and OtherAccount, which differ with regard to shipping methods, taxes, and currency. A corporate account may be associated with several individual customers, and large companies may have different subsidiaries with accounts in different markets. Method getYTDPurchased() sums the year-to-date purchases of all customers using the main account and the accounts of all subsidiaries.

<!-- p.301 -->
- Issues in Testing Object-Oriented Software
Actual Needs and
- Delivered
- User Acceptance (alpha, beta test)
Constraints
- Package
- Review
- System
- System Test
- System
- Specifications
- Integration
- Analysis /
- Review
- Subsystem
- Integration Test
- Subsystem
- Design/Specs
- Analysis /
- Review
- Unit/Component
- Unit/
- Module Test
- Specs
- Components
- User review of external behavior as it is determined or becomes visible
- A&T Activities that require specific approaches for OO SW
Figure 15.5: The impact of object-oriented design and coding on analysis and testing.
of object-oriented applications for concurrent and distributed environments is becoming very frequent.
Object-oriented design and programming greatly impact analysis and testing. However, test designers should not make the mistake of ignoring traditional technology and methodologies. A specific design approach mainly affects detailed design and code, but there are many aspects of software development and quality assurance that are largely independent of the use of a specific design approach. In particular, aspects related to planning, requirements analysis, architectural design, deployment and maintenance can be addressed independently of the design approach. Figure 15.5 indicates the scope of the impact of object-oriented design on analysis and testing.

<!-- p.302 -->
Testing Object-Oriented Software

#### An Orthogonal Approach to Test
Testing all aspects of object-oriented programs simultaneously would be difficult and expensive; fortunately it is also unnecessary. It is more cost-effective to address different features individually, using appropriate techniques for each, and to explicitly address significant interactions (e.g., between inheritance and state-dependent behavior) rather than blindly exploring all different feature combinations.
- The proper blend of techniques depends on many factors: application under test, development approach, team organization, application criticality, development environment and the implementation languages, use of design and language features, and project timing and resource constraints. Nonetheless, we can outline a general approach that works in stages, from single classes to class and system interactions. A single "stage" is actually a set of interrelated test design and test execution activities.
The approach is summarized in the sidebar on page 281 and described in more detail in this section in the order that tests related to a particular class would be executed, although test design and execution activities are actually interleaved and distributed through development.
- The smallest coherent unit for unit testing of object-oriented testing is the class.
Test designers can address inheritance, state-dependent behavior and exceptions with intraclass testing. For example, when testing class Model of Figure 15.3, test designers may first use testing histories (see Section 15.10) to infer that method getExtendedPrice need not be retested, since it has already been tested in class LineItem. On the other hand, test designers must derive new test cases for the new methods and for those affected by the modifications introduced in class Model.
- After considering individual methods, test designers can proceed to design functional test cases from the statechart specification of class Model (see Section 15.5)
and structural test cases from data flow information (see Section 15.7). To execute test cases, test designers may decide to use equivalent scenarios as oracles (see Section 15.8). Test designers will then create test cases for exceptions thrown or handled by the class under test (see Section 15.12). Class Model does not make polymorphic calls, so no additional test cases need be designed to check behavior with variable bindings to different classes.
- Integration (interclass) tests must be added to complete the testing for hierarchy, polymorphism, and exception-related problems. For example, when testing integration of class Model within the Chipmunk Web presence, test designers will identify class
Slot as a predecessor in the integration order and will test it first, before testing its integration with class Model (see Sections 15.5 and 15.7). They will also derive test cases for completing the test of exceptions (see Section 15.12) and polymorphism (see
Section 15.9).
- System and acceptance testing check overall system behavior against user and system requirements. Since these requirements are (at least in principle) independent of the design approach, system and acceptance testing can be addressed with traditional techniques. For example, to test the business logic subsystem of the Chipmunk Web presence, test designers may decide to derive test cases from functional specifications using category-partition and catalog based methods (see Chapter 11).

<!-- p.303 -->
- An Orthogonal Approach to Test

#### Steps in Object-Oriented Software Testing
- Object-oriented testing can be broken into three phases, progressing from individual classes toward consideration of integration and interactions.
- Intraclass: Testing classes in isolation (unit testing)
- 1. If the class-under-test is abstract, derive a set of instantiations to cover sig- nificant cases. Instantiations may be taken from the application (if avail- able) and/or created just for the purpose of testing.
- 2. Design test cases to check correct invocation of inherited and overridden methods, including constructors. If the class-under-test extends classes that have previously been tested, determine which inherited methods need to be retested and which test cases from ancestor classes can be reused.
- 3. Design a set of intraclass test cases based on a state machine model of specified class behavior.
- 4. Augment the state machine model with structural relations derived from class source code and generate additional test cases to cover structural fea- tures.
- 5. Design an initial set of test cases for exception handling, systematically exercising exceptions that should be thrown by methods in the class under test and exceptions that should be caught and handled by them.
- 6. Design an initial set of test cases for polymorphic calls (calls to superclass or interface methods that can be bound to different subclass methods de- pending on instance values).
- Interclass: Testing class integration (integration testing)
- 1. Identify a hierarchy of clusters of classes to be tested incrementally.
- 2. Design a set of functional interclass test cases for the cluster-under-test.
- 3. Add test cases to cover data flow between method calls.
- 4. Integrate the intraclass exception-handling test sets with interclass exception-handling test cases for exceptions propagated across classes.
- 5. Integrate the polymorphism test sets with tests that check for interclass interactions of polymorphic calls and dynamic bindings.
- System and Acceptance: Apply standard functional and acceptance testing tech- niques to larger components and the whole system.

<!-- p.304 -->
Testing Object-Oriented Software

#### Intraclass Testing
Unit and integration testing aim to expose faults in individual program units and in their interactions, respectively. The meaning of "unit" is the smallest development work assignment for a single programmer that can reasonably be planned and tracked.
In procedural programs, individual program units might be single functions or small sets of strongly related functions and procedures, often included in a single file of source code. In object-oriented programs, small sets of strongly related functions or procedures are naturally identified with classes, which are generally the smallest work units that can be systematically tested.
- Treating an individual method as a unit is usually not practical because methods in a single class interact by modifying object state and because the effect of an individual method is often visible only through its effect on other methods. For example, method check configuration of class computer, shown in Figure 15.1, can be executed only if the object is in a given state, and its result depends on the current configuration. The method may execute correctly in a given state (i.e., for a given configuration), but may not execute correctly in a different state (e.g., accepting malformed configurations or rejecting acceptable configurations). Moreover, method check configuration might produce an apparently correct output (return value) but leave the object in an incorrect state.

#### Testing with State Machine Models
Since the state of an object is implicitly part of the input and output of methods, we need a way to systematically explore object states and transitions. This can be guided by a state machine model, which can be derived from module specifications.
- A state machine model can be extracted from an informal, natural language specification of intended behavior, even when the specification does not explicitly describe states and transitions. States can be inferred from descriptions of methods that act differently or return different results, depending on the state of the object; this includes any description of when it is allowable to call a method. Of course, one wants to derive only a reasonable number of abstract states as representatives of a much larger number of concrete states, and some judgment is required to choose the grouping. For example, if an object kept an integer count, we might choose "zero" and "nonzero" as representative states, rather than creating a different state for every possible value. The principle to observe is that we are producing a model of how one method affects another, so the states should be refined just enough to capture interactions. Extracting a state machine from an informal specification, and then creating test cases (sequences of method calls)
to cover transitions in that model, are illustrated in the sidebar on page 283.
- Sometimes an explicit state machine model is already available as part of a specification or design. If so, it is likely to be in the form of a statechart (also known as a state statechart (state diagram)
diagram in the UML family of notations). Statecharts include standard state transition diagrams, but also provide hierarchical structuring constructs. The structuring facilities of statecharts can be used to organize and hide complexity, but this complexity must be exposed to be tested.

<!-- p.305 -->
- Testing with State Machine Models

#### From Informal Specs to Transition Coverage
- An Informal Specification of Class Slot
- Slot represents a configuration choice in all instances of a particular model of computer.
- It may or may not be implemented as a physical slot on a bus. A given model may have zero or more slots, each of which is marked as required or optional. If a slot is marked as
- "required," it must be bound to a suitable component in all legal configurations.
- Class Slot offers the following services:
- Incorporate: Make a slot part of a model, and mark it as either required or optional. All instances of a model incorporate the same slots.
- Example: We can incorporate a required primary battery slot and an optional sec- ondary battery slot on the Chipmunk C20 laptop that includes two battery slots. The
- C20 laptop may then be sold with one battery or two batteries, but it is not sold without at least the primary battery.
- Bind: Associate a compatible component with a slot. Example: We can bind slot primary battery to a Blt4, Blt6, or Blt8 lithium battery or to a Bcdm4 nickel cadmium battery.
- We cannot bind a disk drive to the battery slot.
- Unbind: The unbind operation breaks the binding of a component to a slot, reversing the effect of a previous bind operation.
- IsBound: Returns true if a component is currently bound to a slot, or false if the slot is currently empty.
- The Corresponding Finite State Machine
- A simple analysis of the informal specification of class Slot allows one to identify states and transitions. Often an analysis of natural language specifications will reveal ambiguities that must be resolved one way or the other in the model; these may suggest additional test cases to check the interpretation, or lead to refinement of the specification, or both. For class slot, we infer that the bind operation makes sense only after the slot has been incorporated in a model, and that it is initially empty.
isBound incorporate unBind
- Not present
- Unbound
- Bound isBound bind unBind
- The Generated Test Case Specifications
- A single test case will be given as a sequence of method calls. For class Slot, the following test cases suffice to execute each transition in the state machine model:
- TC-1 incorporate, isBound, bind, isBound
- TC-2 incorporate, unBind, bind, unBind, isBound

<!-- p.306 -->
Testing Object-Oriented Software
CLASS: Model
- CLASS: Model noModelSelected selectModel(model)
deselectModel()
send modelDB: getModel(modelID,this)
modelSelected addComponent(slot, component)
removeComponent(slot)
workingConfiguration send modelDB: findComponent()
send slot:unbind()
send slot:bind()
isLegalConfiguration()
addComponent(slot, component)
- [legalConfig = true] removeComponent(slot)
send modelDB: get_component()
send slot:unbind()
send slot:bind validConfiguration
- Figure 15.6: Statechart specification of class Model.
- The most common structuring mechanism in statecharts is grouping of states in superstates (also called OR-states).
- A transition from a superstate is equivalent to a superstate (OR-state)
transition from every state contained within it. A transition to a superstate is equivalent to a transition to the initial state within the superstate. We can obtain an ordinary state machine by "flattening" the statechart hierarchy, replacing transitions to and from superstates to transitions among elementary states.
- Figure 15.6 shows a statechart specification for class Model of the business logic of the Chipmunk Web presence. Class Model provides methods for selecting a computer model and a set of components to fill logical and physical slots. The state modelSelected is decomposed into its two component states, with entries to modelSelected directed to the default initial state workingConfiguration.
- Table 15.1 shows a set of test cases that cover all transitions of the finite state machine of Figure 15.7, a flattened version of the statechart of Figure 15.6. Notice that transition selectModel of the statechart corresponds to a single transition in the
FSM, since entry to the superstate is directed to the default initial state, while transition deselectModel of the statechart corresponds to two transitions in the FSM, one for each of the two children states, since the superstate can be exited while in either component state.
- In covering the state machine model, we have chosen sets of transition sequences that together exercise each individual transition at least once. This is the transition adequacy criterion introduced in Chapter 14. The stronger history-sensitive criteria described in that chapter are also applicable in principle, but are seldom used because

<!-- p.307 -->
- Testing with State Machine Models noModelSelected selectModel(model)
deselectModel()
addComponent(slot, component)
- removeComponent(slot) workingConfiguration deselectModel()
isLegalConfiguration()
addComponent(slot, component)
- [legalConfig=false] addComponent(slot, component)
removeComponent(slot)
validConfiguration addComponent(slot, component)
- isLegalConfiguration()
- [legalConfig=true] removeComponent(slot)
Figure 15.7: Finite state machine corresponding to the statechart of Figure 15.6.
Test Case TCA
- Test Case TCB
- Test Case TCC selectModel(M1)
selectModel(M1)
selectModel(M1)
addComponent(S1,C1)
deselectModel()
addComponent(S1,C1)
addComponent(S2,C2)
selectModel(M2)
removeComponent(S1)
isLegalConfiguration()
addComponent(S1,C1)
addComponent(S1,C2)
addComponent(S2,C2)
isLegalConfiguration()
removeComponent(S1)
isLegalConfiguration()
Test Case TCD
- Test Case TCE selectModel(M1)
selectModel(M1)
addComponent(S1,C1)
addComponent(S1,C1)
addComponent(S2,C2)
addComponent(S2,C2)
addComponent(S3,C3)
addComponent(S3,C3)
deselectModel()
removeComponent(S2)
selectModel(M1)
addComponent(S2,C4)
addComponent(S1,C1)
isLegalConfiguration()
isLegalConfiguration()
Table 15.1: A set of test cases that satisfies the transition coverage criterion for the statechart of Figure 15.6.

<!-- p.308 -->
Testing Object-Oriented Software of their cost.
- Even transition coverage may be impractical for complex statecharts. The number of states and transitions can explode in "flattening" a statechart that represents multiple threads of control. Unlike flattening of ordinary superstates, which leaves the number of elementary states unchanged while replicating some transitions, flattening of concurrent state machines (so-called AND-states) produces new states that are combinations of elementary states.
- Figure 15.8 shows the statechart specification of class Order of the business logic of the Chipmunk Web presence. Figure 15.9 shows the corresponding "flattened" state machine. Flattening the AND-state results in a number of states equal to the Cartesian product of the elementary states (3 × 3 = 9 states) and a corresponding number of transitions. For instance, transition add item that exits state not scheduled of the statechart corresponds to three transitions exiting the states not schedXcanc no fee, not schedXcanc fee, and not schedXnot canc, respectively. Covering all transitions at least once may result in a number of test cases that exceeds the budget for testing the class. In this case, we may forgo flattening and use simpler criteria that take advantage of the hierarchical structure of the statechart.
- Table 15.2 shows a test suite that satisfies the simple transition coverage adequacy criterion, which requires the execution of all transitions that appear in the statechart.
∆simple transition coverage
The criterion requires that each statechart transition is exercised at least once, but does not guarantee that transitions are exercised in all possible states. For example, transition add item, which leaves the initial state, is exercised from at least one substate, but not from all possible substates as required by the transition coverage adequacy criterion.

#### Interclass Testing
Interclass testing is the first level of integration testing for object-oriented software.
While intraclass testing focuses on single classes, interclass testing checks interactions among objects of different classes. As in integration testing of imperative programs, test designers proceed incrementally, starting from small clusters of classes.
- Since the point of interclass testing is to verify interactions, it is useful to model potential interactions through a use/include relation. Classes A and B are related by the use/include relation if objects of class A make method calls on objects of class B, or if objects of class A contain references to objects of class B. Inheritance is ignored (we do not consider a subclass to use or include its ancestors), and abstract classes, which cannot directly participate in interactions, are omitted. Derivation of the use/include relation from a conventional UML class diagram is illustrated in Figures 15.10 and
- Interclass testing strategies usually proceed bottom-up, starting from classes that depend on no others. The implementation-level use/include relation among classes typically parallels the more abstract, logical depends relation among modules (see sidebar on page 292), so a bottom-up strategy works well with cluster-based testing. For example, we can start integrating class SlotDB with class Slot, and class Component with class ComponentDB, and then proceed incrementally integrating classes ModelDB and
Model, up to class Order.

<!-- p.309 -->
- Interclass Testing addItem(item, quantity)
removeItem(item, quantity)
CLASS: Order
CLASS: Order
- orderInProgress computeShippingCosts package()
send priceDB.getScheduledPrice()
send priceDB.getShippingCost(shipMeans)
removeItem(item, quantity)
- addItem(item, quantity) orderCompleted computeDiscount purchase()
- [purchase = OK] send customer.getDiscount(scheduledPrice)
readyForShipping placeOrder() [placeOrder=OK]
send order.startTimer()
- OrderPlaced cancellableNoFee notScheduled
- 24_hours_after_place()
- [24_hours_after_place()=True] schedule()
suspend()
cancellableFee scheduled
- 5daysBeforeshipping()
- [5daysBeforeShipping = true] cancel(no_charge)
ship()
- 5daysBeforeShipping()
- [5daysBeforeshipping = true] shipping notCancellable
- __addressUnknown()__
- ______deliver()______ addressUnknown()
send customer.undelivered(), send account.charge()
cancel(shipRestockCharge)
send account.charge()
delivered cancelled
Figure 15.8: Statechart specification of class Order. This is a conceptual model in which both methods of class Order and method calls by class Order are represented as transitions with names that differ from method names in the implementation (e.g.,
5DaysBeforeShipping is not a legal method or field name).

<!-- p.310 -->
Testing Object-Oriented Software
- add remove item item orderInProgress add remove package item item remove add add add
- orderCompleted add item item itemremove item remove
- item get remove
- get shipping item item
- item discount purchase cost readyForShipping place_order not_schedXcanc_no_fee
- schedule suspend
- 24_hours schedXcanc_no_fee ship
5_days
- not_schedXcanc_fee
- 24_hours schedule
- 5_days shipXcanc_no_fee
- 5_days suspend schedXcanc_fee ship
- 24_hours not_schedXnot_canc
- 5_days schedule
- 5_days cancel cancel
- shipXcanc_fee
- (no_charge)
(no_charge)
cancel
- suspend (charge)
- schedXnot_canc cancel ship
- 5_days
- (no_charge) cancel cancel deliver
- (charge)
- (charge) shipXnot_canc deliver address unknown deliver delivered cancelled
Figure 15.9: Finite state machine corresponding to the statechart of Figure 15.8.

<!-- p.311 -->
- Interclass Testing
- Test Case TCB
- Test Case TCC
Test Case TCA
- add item() add item()
- 24 hours() add item()
add item()
add item()
- 5 days() remove item()
add item()
package()
schedule()
package()
add item()
get shipping cost()
ship()
get shipping cost()
package()
get discount()
deliver()
get discount()
get shipping cost()
purchase()
purchase()
get discount()
place order()
place order()
purchase()
add item()
- 24 hours() place order()
package()
- 5 days()
- 24 hours() get shipping cost()
schedule()
- 5 days() get discount()
ship()
schedule()
purchase()
deliver()
ship()
place order()
deliver()
- Test Case TCE
Test Case TCD
- add item() add item()
purchase()
- Test Case TCF add item()
add item()
place order()
package()
add item()
package()
- 24 hours() get shipping cost()
add item()
get shipping cost()
- 5 days() get discount()
package()
get discount()
schedule()
purchase()
get shipping cost()
purchase()
ship()
place order()
get discount()
place order()
deliver()
schedule()
purchase()
remove item()
suspend()
place order()
add item()
- 5 days() schedule()
package()
cancel()
schedule()
get shipping cost()
ship()
get discount()
deliver()
Test Case TCG
- Test Case TCH
- Test Case TCI add item()
add item()
add item()
add item()
add item()
add item()
package()
package()
package()
get shipping cost()
get shipping cost()
get shipping cost()
get discount()
get discount()
get discount()
purchase()
purchase()
purchase()
place order()
place order()
place order()
schedule()
schedule()
schedule()
ship()
- 5 days()
- 24 hours() address unknown()
address unknown()
cancel()
Table 15.2: A test suite that satisfies the simple transition coverage adequacy criterion for the statechart of Figure 15.8. Transitions are indicated without parameters for simplicity.

<!-- p.312 -->
Testing Object-Oriented Software
- Customer
- Order
Account
- Package
- 0..*
- *
- *
- *
- *
- *
USAccount
- OtherAccount
- CustomerCare
- LineItem
JPAccount
EUAccount
- UKAccount
- SimpleItem
- CompositeItem
- *
- *
- *
- *
- Model
- PriceList
- Component
- *
- *
- *
- Slot
- *
- ModelDB
- SlotDB
- ComponentDB
- CSVdb
Figure 15.10: Part of a class diagram of the Chipmunk Web presence. Classes Account,
LineItem, and CSVdb are abstract.

<!-- p.313 -->
- Interclass Testing
- CustomerCare
- Package
- Customer
- UKAccount
- Order
JPAccount
- EUAccount
- USAccount
- OtherAccount
- Model
- PriceList
- Component
- Slot
- ComponentDB
- ModelDB
- SlotDB
Figure 15.11: Use/include relation for the class diagram in Figure 15.10. Abstract classes are not included. Two classes are related if one uses or includes the other.
Classes that are higher in the diagram include or use classes that are lower in the diagram.

<!-- p.314 -->
Testing Object-Oriented Software

#### Dependence
The hierarchy of clusters for interclass testing is based on a conceptual relation of dependence, and not directly on concrete relations among implementation classes (or implementation-level design documentation).
Module A depends on module B if the functionality of B must be present for the functionality of A to be provided.
If A and B are implemented as classes or clusters of closely related classes, it is likely that the logical depends relation will be reflected in concrete relations among the classes. Typically, the class or classes in A will either call methods in the class or classes in B, or classes in A will have references to classes in B forming a contains relation among their respective objects.
Concrete relations among classes do not always indicate dependence. It is common for contained objects to have part-of relations with their ancestors in the containment hierarchy, but the dependence is normally from container to contained object and not vice versa. It is also common to find calls from framework libraries to methods that use those libraries. For example, the SAX API for parsing XML is an event-driven parsing framework, which means the parsing library makes calls (through interfaces)
on methods provided by the application. This style of event handling is most familiar to Java programmers through the standard Java graphical user interface libraries. It is clear that the application depends on the library and not vice versa.
The depends relation is as crucial to other software development processes as it is to testing. It is essential to building a system as a set of incremental releases, and to scheduling and managing the construction of each release. The depends relation may be documented in UML package diagrams, and even if not documented explicitly it is surely manifest in the development build order. Test designers may (and probably should) be involved in defining the build order, but should not find themselves in the position of discovering or re-creating it after the fact.
- Well-designed systems normally have nearly acyclic dependence relations, with dependence loops limited to closely related clusters. When there are larger loops in the relation, or when a use/include relation among classes runs contrary to the depends relation (e.g., an "up-call" to an ancestor in the depends relation), the loop can be broken by substituting a stub for the ancestor class. Thus, we always work with an acyclic graph of clusters.
- In principle, while climbing the dependence relation, a thorough interclass testing should consider all combinations of possible interactions. If, for example, a test case for class Order includes a call to a method of class Model, and the called method calls a method of class Slot, each call should be exercised for all relevant states of the different classes, as identified during intraclass testing. However, this suffers from the same kind of combinatorial explosion that makes flattening concurrent state diagrams impractical.
We need to select a subset of interactions among the possible combinations of method calls and class states. An arbitrary or random selection of interactions may be an acceptable solution, but in addition one should explicitly test any significant interaction scenarios that have been previously identified in design and analysis.

<!-- p.315 -->
- Structural Testing of Classes
Interaction scenarios may have been recorded in the form of UML interaction diagrams, expressed as sequence or collaboration diagrams. These diagrams describe interactions among objects and can be considered essentially as test scenarios created during the course of design.
In addition to testing the scenarios spelled out in sequence or collaboration diagrams, the test designer can vary those scenarios to consider illegal or unexpected interaction sequences. For example, replacing a single interaction in a sequence diagram with another interaction that should not be permitted at that point yields a test case that checks error handling.
Figure 15.12 shows a possible pattern of interactions among objects, when a customer assembling an order O first selects the computer model C20, then adds a hard disk HD60 that is not compatible with the slots of the selected model, and then adds
"legal" hard disk HD20. The sequence diagram indicates the sequence of interactions among objects and suggests possible testing scenarios. For example, it suggests adding a component after having selected a model. In other words, it indicates interesting states of objects of type ModelDB and Slots when testing class Model.
Unlike statecharts, which should describe all possible sequences of transitions that an object can undergo, interaction diagrams illustrate selected interactions that the designers considered significant because they were typical, or perhaps because they were difficult to understand. Deriving test cases from interaction diagrams is useful as a way of choosing some significant cases among the enormous variety of possible interaction sequences, but it is insufficient as a way of ensuring thorough testing. Integration tests should at the very least repeat coverage of individual object states and transitions in the context of other parts of the cluster under test.

#### Structural Testing of Classes
In testing procedural code, we take specifications as the primary source of information for test design (functional testing), and then we analyze implementation structure and add test cases as needed to cover additional variation (structural testing). The same approach applies to object-oriented programs and for the same reasons. The techniques described in previous sections are all based on specification of intended behavior. They should be augmented (but never replaced) by structural techniques.
If we compare the implementation of class Model shown in Figures 15.1 and 15.2 with its specification in Figures 15.3 and 15.6, we notice that the code uses an instance variable legalConfig and an internal (private) method checkConfiguration to optimize the implementation of method isLegalConfiguration. The functional test cases shown in Table 15.1 do not include method checkConfiguration, though some of them will call it indirectly through isLegalConfiguration. An alert test designer will note that every modification of the object state that could possibly invalidate a configuration should reset the hidden legalConfig variable to False, and will derive structural test cases to cover behaviors not sufficiently exercised by functional test cases.
The chief difference between functional testing techniques for object-oriented software and their counterparts for procedural software (Chapters 10, 11, and 14) is the central role of object state and of sequences of method invocations to modify and ob-

<!-- p.316 -->
Testing Object-Oriented Software
O:Order
C20:Model
- ChiMod:ModelDB
- C20Comp:Component
- C20slot:Slots
- ChiSlot:SlotDB
- ChiComp:ComponentDB selectModel()
- getModel(C20) select()
extract(C20)
addComponent(HD60)
- contains(HD60) found isCompatible(HD60)
incompatible fail addComponent(HD20)
- contains(HD20) found isCompatible(HD20)
compatible bind success
Figure 15.12: A (partial) sequence diagram that specifies the interactions among objects of type Order, Model, ModelDB, Component, ComponentDB, Slots, and SlotDB, to select a computer, add an illegal component, and then add a legal one.

<!-- p.317 -->
- Structural Testing of Classes serve object state. Similarly, structural test design must be extended beyond consideration of control and data flow in a single method to take into account how sequences of method invocations interact. For example, tests of isLegalConfiguration would not be sufficient without considering the prior state of private variable legalConfig.
Since the state of an object is comprised of the values of its instance variables,
- intraclass structural testing the number of possible object states can be enormous. We might choose to consider only the instance variables that do not appear in the specification, and add only those to the state machine representation of the object state. In the class Model example, we will have to add only the state of the Boolean variable legalConfig, which can at most double the number of states (and at worst quadruple the number of transitions). While we can model the concrete values of a single Boolean variable like legalConfig, this approach would not work if we had a dozen such variables, or even a single integer variable introduced in the implementation. To reduce the enormous number of states obtained by considering the combinations of all values of the instance variables, we could select a few representative values.
Another way to reduce the number of test cases based on interaction through instance variable values while remaining sensitive enough to catch many common oversights is to model not the values of the variables, but the points at which the variables receive those values. This is the same intuition behind data flow testing described in Chapter 13, although it requires some extension to cover sequences in which one method defines (sets) a variable and another uses that variable. Definition-use pairs for the instance variables of an object are computed on an intraclass control flow graph that joins all the methods of a single class, and thus allows pairing of definitions and uses that occur in different methods.
Figure 15.13 shows a partial intraclass control flow graph of class Model. Each method is modeled with a standard control flow graph (CFG), just as if it were an independent procedure, except that these are joined to allow paths that invoke different methods in sequence. To allow sequences of method calls, the class itself is modeled with a node class Model connected to the CFG of each method. Method Model includes two extra statements that correspond to the declarations of variables legalConfig and modelDB that are initialized when the constructor is invoked.3
Sometimes definitions and uses are made through invocation of methods of other classes. For example, method addComponent calls method contains of class componentDB. Moreover, some variables are structured; for example, the state variable slot is a complex object. For the moment, we simply "unfold" the calls to external methods, and we treat arrays and objects as if they were simple variables.
A test case to exercise a definition-use pair (henceforth DU pair) is a sequence of method invocations that starts with a constructor, and includes the definition followed by the use without any intervening definition (a definition-clear path). A suite of test cases can be designed to satisfy a data flow coverage criterion by covering all such pairs. In that case we say the test suite satisfies the all DU pairs adequacy criterion.
- ∆all DU pairs adequacy
Consider again the private variable legalConfig in class Model, Figures 15.1 and
- criterion
15.2. There are two uses of legalConfig, both in method isLegalConfiguration, one
3We have simplified Figure 15.13 by omitting methods getHeightCm, getWidthCm, getDepthCm, and getWeightGm, since they depend only on the constructor and do not affect other methods. Exception handlers are excluded since they will be treated separately, as described in Section 15.12.

<!-- p.318 -->
Testing Object-Oriented Software
- Model() boolean legalConfig = false void deselectModel(String modelID)
- ModelDB modelDB = null void selectModel(String modelID)
modelID = NoModel
- modelDB = NoModel openDB()
longName = "No...selected"
- exit Model modelDB getModel(modelID,this)
Slot = null
- class
- Model exit selectModel exit deselectModel
- void removeComponent (int slotIndex)
void addComponent(int slotIndex, String sku)
Slot slot[slotIndex]
- if (slots[slotIndex].isBound())
if (componentDB contains (sku))
- True
False
- True
- False slots[slotIndex].unbind slot.unbind();
Component comp = new Component(order,sku)
- legalConfig=false legalConfig=false;
- if (Comp.isCompatible(slot,slotID))
- True
- False exit removeComponent slot.bind(comp);
slot.unbind();
legalConfig=false
- void checkConfiguration()
exit addComponent
- legalConfig=true int i=0 boolean isLegalConfiguratuon()
- if i<slot.length if (!legalConfig)
- False
- True
- True exit checkConfiguration
- Slot slot=slots[i]
- False checkConfiguration();
- ++i return legalConfig if(slot.required && !slot.isBound()
- True
- False legalConfig=false
Figure 15.13: A partial intraclass control flow graph for the implementation of class
Model in Figures 15.1 and 15.2.

<!-- p.319 -->
- Structural Testing of Classes in the if and one in the return statement; and there are several definitions in methods addComponent, removeComponent, checkConfiguration and in the constructor, which initializes legalConfig to False. The all DU pairs adequacy criterion requires a test case to exercise each definition followed by each use of legalConfig with no intervening definitions.
Specifications do not refer to the variable legalConfig and thus do not directly consider method interactions through legalConfig or contribute to defining test cases to exercise such interactions. This is the case, for example, in the invocation of method checkConfiguration in isLegalConfiguration: The specification suggests that a single invocation of method isLegalConfiguration can be sufficient to test the interactions involving this method, while calls to method checkConfiguration in isLegalConfiguration indicate possible failures that may be exposed only after two calls of method isLegalConfiguration. In fact, a first invocation of isLegalConfiguration with value True for legalConfig implies a call to checkConfiguration and consequent new definitions of legalConfig. Only a second call to isLegalConfiguration would exercise the use of the new value in the if statement, thus revealing failures that may derive from bad updates of legalConfig in checkConfiguration.
The all DU pairs adequacy criterion ensures that every assignment to a variable is tested at each of the uses of that variable, but like other structural coverage criteria it is not particularly good at detecting missing code. For example, if the programmer omitted an assignment to legalConfig, there would be no DU pair connecting the missing assignment to the use. However, assignments to legalConfig are correlated with updates to slots, and all DU pairs coverage with respect to slots is likely to reveal a missing assignment to the Boolean variable. Correlation among assignments to related fields is a common characteristic of the structure of object-oriented software.
Method calls and complex state variables complicate data flow analysis of objectoriented software, as procedure calls and structured variables do in procedural code.
- interclass structural testing
As discussed in Chapters 6 and 13, there is no universal recipe to deal with interclass calls. Test designers must find a suitable balance between costs and benefits.
A possible approach to deal with interclass calls consists in proceeding incrementally following the dependence relation, as we did for functional interclass testing.
The dependence relation that can be derived from code may differ from the dependence relation derived from specifications. However, we can still safely assume that well-designed systems present at most a small number of easily breakable cycles. The dependencies of the implementation and specification of class Model are the same and are shown in Figure 15.11.
Leaf classes of the dependence hierarchy can be analyzed in isolation by identifying definitions and uses of instance variables, as just shown. The data flow information collected on leaf classes can be summarized by marking methods that access but do not modify the state as Inspectors; methods that modify, but do not otherwise access
- ∆inspector the state, as Modifiers; and methods that both access and modify the state as Inspec-
- ∆modifier tor/Modifiers.
- ∆inspector/ modifiers
When identifying inspectors, modifiers and inspector/modifiers, we consider the whole object state. Thus, we mark a method as inspector/modifier even if it uses just one instance variable and modifies a different one. This simplification is crucial to

<!-- p.320 -->
Testing Object-Oriented Software scalability, since distinguishing uses and definitions of each individual variable would quickly lead to an unmanageable amount of information while climbing the dependence hierarchy.
- If methods contain more than one execution path, we could summarize the whole method as an inspector, modifier, or inspector/modifier, or we could select a subset of paths to be considered independently. A single method might include Inspector,
Modifier, and Inspector/Modifier paths.
- Once the data flow information of leaf classes has been summarized, we can proceed with classes that only use or contain leaf classes. Invocations of modifier methods and inspector/modifiers of leaf classes are considered as definitions. Invocations of inspectors and inspector/modifiers are treated as uses. When approximating inspector/modifiers as uses, we assume that the method uses the values of the instance variables for computing the new state. This is a common way of designing methods, but some methods may fall outside this pattern. Again, we trade precision for scalability and reduced cost.
- We can then proceed incrementally analyzing classes that depend only on classes already analyzed, until we reach the top of the hierarchy. In this way, each class is always considered in isolation, and the summary of information at each step prevents exponential growth of information, thus allowing large classes to be analyzed, albeit at a cost in precision.
- Figure 15.14 shows the summary information for classes Slot, ModelDB, and Model.
The summary information for classes Slot and ModelDB can be used for computing structural coverage of class Model without unfolding the method calls. The summary information for class Model can be used to compute structural coverage for class Order without knowing the structure of the classes used by class Order. Method checkConfiguration is not included in the summary information because it is private. The three paths in checkConfiguration are included in the summary information of the calling method isLegalConfiguration.
- While summary information is usually derived from child classes, sometimes it is useful to provide the same information without actually performing the analysis, as we have done when analyzing class Model. This is useful when we cannot perform data flow analysis on the child classes, as when child classes are delivered as a closed component without source code, or are not available yet because the development is still in progress.

#### Oracles for Classes
Unit (intraclass) and integration (interclass) testing require suitable scaffolding to exercise the classes under test (drivers and stubs) and to inspect the test results (oracles).
Constructing stubs and drivers for object-oriented software is essentially similar to the same task for procedural programs, and as in procedural programs, stubs can be avoided to the extent that the order of test execution is aligned with the build order of the software system. Oracles, however, can be more difficult to construct, owing to encapsulation of object state.
- The effect of executing a method or a whole sequence of methods in a test case

<!-- p.321 -->
- Oracles for Classes
Class Slot
Slot()
- modifier bind()
- modifier unbind()
- modifier isBound()
- inspector
Class ModelDB
ModelDB()
- modifier getModel()
- inspector findModel()
- inspector
Class Model
Model()
- modifier selectModel()
- modifier deselectModel()
- modifier addComponent() [1,2,8,9,10]
- inspector/modifier addComponent() [1,2,3,4,5,6,10]
- inspector/modifier addComponent() [1,2,3,4,7,10]
- inspector/modifier removeComponent() [1,2,3,4,5]
- inspector/modifier removeComponent() [1,2,4,5]
- inspector/modifier isLegalConfiguration() [1,2,3,[1,2,3,4,9],4]
- inspector/modifier isLegalConfiguration() [1,2,3,[1,2,3,4,5,6,7,4,9],4]
- inspector/modifier isLegalConfiguration() [1,2,3,[1,2,3,4,5,6,7,8,4,9],4]
- inspector/modifier isLegalConfiguration() [1,2,4]
- modifier
Figure 15.14: Summary information for structural interclass testing for classes Slot,
ModelDB, and Model. Lists of CFG nodes in square brackets indicate different paths, when methods include more than one part.

<!-- p.322 -->
Testing Object-Oriented Software is not only the outputs produced, but also the state of the objects after execution. For example, if method deselectModel of class Model does not clear the array slots, it is erroneous, even if it produces the expected visible outputs. Thus, oracles need to check the validity of both output and state. Unfortunately for the oracle builder, though, the state of objects may not be directly accessible. For example, variable slots is private and thus cannot be directly accessed by an oracle outside the class under test.
- One approach to building oracles is to break the encapsulation, for example, by modifying the source code to allow inspection of private variables. If we violate encapsulation by modifying code just for the purpose of testing, rather than leaving the modifications in the actual delivered code, then we risk differences in behavior between what is tested and what is used. We may mask faults, or we may inadvertently insert faults not present in the original code, particularly if we make modifications by hand.
Even a small difference in performance can be important in a real-time system or in a multi-threaded system sensitive to scheduler decisions.
- Modifications that remain in the code, or (better) design rules that require programmers to provide observability interfaces, avoid discrepancies between the production code and the tested code. This is a particularly attractive option if the interface for observing object state can be separated from the main class, as one can for example do with a C++ friend class.4 An observability interface can be a collection of observer methods, or a single method to produce a representation of the full object state. Often an interface that produces a readable, canonical representation of an object value will be useful in debugging as well as in testing.
- A second alternative is not to reveal the internal state of an object per se, but to provide a way of determining whether two objects are equivalent. Here "equivalent"
does not mean that the internal states of two objects are identical, but that they represent the same abstract value. For example, we might consider the Java Vector class as representing a sequence. If so, then not only might two vectors with different capacities be considered equivalent, but we might even consider a vector object and a linked list object to be equivalent if they contain the same elements in the same order.
- An (abstract) check for equivalence can be used in a test oracle if test cases exercise two sequences of method calls that should (or should not) produce the same equivalent scenarios object state. Comparing objects using this equivalent scenarios approach is particularly suitable when the classes being tested are an instance of a fairly simple abstract data type, such as a dictionary structure (which includes hash tables, search trees, etc.), or a sequence or collection.
- Table 15.3 shows two sequences of method invocations, one equivalent and one non-equivalent to test case TCE for class Model. The equivalent sequence is obtained by removing "redundant" method invocations — invocations that brings the system to a previous state. In the example, method deselectModel cancels the effect of previous invocations of method selectModel and addComponent. The nonequivalent sequence is obtained by selecting a legal subset of method invocations that bring the object to a different state.
4A "friend" class in C++ is permitted direct access to private variables in another class. There is no direct equivalent in Java or SmallTalk, although in Java one could obtain a somewhat similar effect by using package visibility for variables and placing oracles in the same package.

<!-- p.323 -->
- Polymorphism and Dynamic Binding
- Scenario TCE1
- Scenario TCE2
Test Case TCE
- selectModel(M2) selectModel(M2)
selectModel(M1)
addComponent(S1,C1)
addComponent(S1,C1)
addComponent(S1,C1)
isLegalConfiguration()
addComponent(S2,C2)
addComponent(S2,C2)
isLegalConfiguration()
isLegalConfiguration()
deselectModel()
selectModel(M2)
addComponent(S1,C1)
isLegalConfiguration()
- EQUIVALENT
- NON-EQUIVALENT
Table 15.3: Equivalent and nonequivalent scenarios (invocation sequences) for test case TCE from Table
15.1 for class Model.
Producing equivalent sequences is often quite simple. While finding nonequivalent sequences is even easier, choosing a few good ones is difficult. One approach is to hypothesize a fault in the method that "generated" the test case, and create a sequence that could be equivalent if the method contained that fault. For example, test case TCE was designed to test method deselectModel. The nonequivalent sequence of Table 15.3 leads to a state that could be produced if method deselectModel did not clear all slots, leaving component C2 bound to slot S2 in the final configuration.
One sequence of method invocations is equivalent to another if the two sequences lead to the same object state. This does not necessarily mean that their concrete representation is bit-for-bit equal. For example, method addComponent binds a component to a slot by creating a new Slot object (Figure 15.2). Starting from two identical Model objects, and calling addComponent on both with exactly the same parameters, would result in two objects that represent the same information but that nonetheless would contain references to distinct Slot objects. The default equals method inherited from class Object, which makes a bit-for-bit comparison, would not consider them equivalent. A good practice is to add a suitable observer method to a class (e.g., by overriding the default equals method in Java).

#### Polymorphism and Dynamic Binding
Limited use of polymorphism and dynamic binding is easily addressed by unfolding polymorphic calls, considering each method that can be dynamically bound to each polymorphic call. Complete unfolding is impractical when many references may each be bound to instances of several subclasses.
Consider, for example, the code fragment in Figure 15.15. Object Account may by an instance of any of the classes USAccount, UKAccount, EUAccount, JPAccount, or
OtherAccount. Method validateCredit can be dynamically bound to methods validateCredit of any of the classes EduCredit, BizCredit, or IndividualCredit, each implementing different credit policies. Parameter creditCard may be dynamically bound to VISACard,

<!-- p.324 -->
Testing Object-Oriented Software
- abstract class Credit { abstract boolean validateCredit( Account a, int amt, CreditCard c);
- }
Figure 15.15: A method call in which the method itself and two of its parameters can be dynamically bound to different classes.
AmExpCard, or ChipmunkCard, each with different characteristics. Even in this simple example, replacing the calls with all possible instances results in 45 different cases (5 possible types of account × 3 possible types of credit × 3 possible credit cards).
- The explosion in possible combinations is essentially the same combinatorial explosion encountered if we try to cover all combinations of attributes in functional testing, and the same solutions are applicable. The combinatorial testing approach presented in Chapter 11 can be used to choose a set of combinations that covers each pair of possible bindings (e.g., Business account in Japan, Education customer using Chipmunk Card), rather than all possible combinations (Japanese business customer using
Chipmunk card). Table 15.4 shows 15 cases that cover all pairwise combinations of calls for the example of Figure 15.15.
- Account
- Credit creditCard
- USAccount
- EduCredit
- VISACard
- USAccount
- BizCredit
- AmExpCard
- USAccount individualCredit
- ChipmunkCard
- UKAccount
- EduCredit
- AmExpCard
- UKAccount
- BizCredit
- VISACard
- UKAccount individualCredit
- ChipmunkCard
- EUAccount
- EduCredit
- ChipmunkCard
- EUAccount
- BizCredit
- AmExpCard
- EUAccount individualCredit
- VISACard
- JPAccount
- EduCredit
- VISACard
- JPAccount
- BizCredit
- ChipmunkCard
- JPAccount individualCredit
- AmExpCard
- OtherAccount
- EduCredit
- ChipmunkCard
- OtherAccount
- BizCredit
- VISACard
- OtherAccount individualCredit
- AmExpCard
Table 15.4: A set of test case specifications that cover all pairwise combinations of the possible polymorphic bindings of Account, Credit, and creditCard.
- The combinations in Table 15.4 were of dynamic bindings in a single call. Bindings in a sequence of calls can also interact. Consider, for example, method getYTDPurchased of class Account shown in Figure 15.4 on page 278, which computes the

<!-- p.325 -->
- Inheritance total yearly purchase associated with one account to determine the applicable discount.
Chipmunk offers tiered discounts to customers whose total yearly purchase reaches a threshold, considering all subsidiary accounts.
The total yearly purchase for an account is computed by method getYTDPurchased, which sums purchases by all customers using the account and all subsidiaries. Amounts are always recorded in the local currency of the account, but getYTDPurchased sums the purchases of subsidiaries even when they use different currencies (e.g., when some are bound to subclass USAccount and others to EUAccount). The intra- and interclass testing techniques presented in the previous section may fail to reveal this type of fault.
The problem can be addressed by selecting test cases that cover combinations of polymorphic calls and bindings. To identify sequential combinations of bindings, we must first identify individual polymorphic calls and binding sets, and then select possible sequences.
Let us consider for simplicity only the method getYTDPurchased. This method is called once for each customer and once for each subsidiary of the account and in both cases can be dynamically bound to methods belonging to any of the subclasses of
Account (UKAccount, EUAccount, and so on). At each of these calls, variable totalPurchased is used and changed, and at the end of the method it is used twice more (to set an instance variable and to return a value from the method).
Data flow analysis may be used to identify potential interactions between possible bindings at a point where a variable is modified and points where the same value is used. Any of the standard data flow testing criteria could be extended to consider each possible method binding at the point of definition and the point of use. For instance, a single definition-use pair becomes n × m pairs if the point of definition can be bound in n ways and the point of use can be bound in m ways. If this is impractical, a weaker but still useful alternative is to vary both bindings independently, which results in m or n pairs (whichever is greater) rather than their product. Note that this weaker criterion would be very likely to reveal the fault in getYTDPurchased, provided the choices of binding at each point are really independent rather than going through the same set of choices in lockstep. In many cases, binding sets are not mutually independent, so the selection of combinations is limited.

#### Inheritance
Inheritance does not introduce new classes of faults except insofar as it is associated with polymorphism and dynamic binding, which we have already discussed, and exception handling, which is discussed in Section 15.12. It does provide an opportunity for optimization by reusing test cases and even test executions. Subclasses share methods with ancestors. Identifying which methods do not need to be retested and which test cases can be reused may significantly reduce testing effort.
Methods of a subclass can be categorized as
New: if they are newly defined in the subclass — that is, they do not occur in the ancestor. New methods include those with the same name but different parameters than methods in ancestor classes.

<!-- p.326 -->
Testing Object-Oriented Software
- Method
- Intra funct
- Intra struct
- Inter funct
- Inter struct
- ⟨TSLI1,Y⟩
- ⟨TSLI2,Y⟩
- ⟨TSLI3,Y⟩
- ⟨TSLI4,Y⟩
- LineItem
- ⟨TSvI1,N⟩
- ⟨−,−⟩
- ⟨−,−⟩
- ⟨−,−⟩ validItem
- ⟨TSgUP1,N⟩
- ⟨−,−⟩
- ⟨TSgUP3,N⟩
- ⟨−,−⟩ getUnitPrice
- ⟨TSgXP1,Y⟩
- ⟨TSgXP2,Y⟩
- ⟨TSgXP3,Y⟩
- ⟨TSgXP4,Y⟩ getExtendedPrice
- ⟨TSgWG1,N⟩
- ⟨−,−⟩
- ⟨−,−⟩
- ⟨−,−⟩ getWeightGm
- ⟨TSgHC1,N⟩
- ⟨−,−⟩
- ⟨−,−⟩
- ⟨−,−⟩ getHeightCm
- ⟨TSgWC1,N⟩
- ⟨−,−⟩
- ⟨−,−⟩
- ⟨−,−⟩ getWidthCm
- ⟨TSgDC1,N⟩
- ⟨−,−⟩
- ⟨−,−⟩
- ⟨−,−⟩ getDepthCm
- Legend: ⟨TSI,B⟩refers to test set I, to be executed if B = Y.
- ⟨−,−⟩means no applicable tests.
- Table 15.5: Testing history for class LineItem
Recursive: if they are inherited from the ancestor without change — that is, they occur
- only in the ancestor.
Redefined: if they are overridden in the subclass, that is, both occur in the subclass.
Abstract new: if they are newly defined and abstract in the subclass.
Abstract recursive: if they are inherited from the ancestor, where they are abstract.
Abstract redefined: if they are redefined in the subclass, and they are abstract in the
- ancestor.
- When testing a base class, one that does not specialize a previously tested class, we can summarize the testing information in a simple table that indicates the sets of generated and executed test cases. Such a table is called a testing history.
testing history
- In general we will have four sets of test cases for a method: intraclass functional, intraclass structural, interclass functional, and interclass structural. For methods that do not call methods in other classes, we will have only intraclass test cases, since no integration test focuses on such methods. For abstract methods, we will only have functional test cases, since we do not have the code of the method. Each set of test cases is marked with a flag that indicates whether the test set can be executed.
- Table 15.5 shows a testing history for class LineItem, whose code is shown in
Figure 15.16. Methods validItem, getWeightGm, getHeightCm, getWidthCm, and getDepthCm are abstract and do not interact with external classes; thus we only have intraclass functional test cases that cannot be directly executed. Method getUnitPrice is abstract, but from the specifications (not shown here) we can infer that it interacts with other classes; thus we have both intra- and interclass functional test cases. Both the constructor and method getExtendedPrice are implemented and interact with other classes (Order and AccountType, respectively), and thus we have all four sets of test cases.
- New and abstract new methods need to be tested from scratch, thus we need to derive the needed test cases and execute them. We report the testing activity in the testing history of the new class by adding a new row and new test cases. Recursive and

<!-- p.327 -->
- Inheritance
- /** One line item of a customer order (abstract). */ public abstract class LineItem {
- /** The order this LineItem belongs to. */ protected Order order;
- /** Constructor links item to owning order. Must call in subclasses. */ public LineItem(Order order) { order = order; }
- /** Stock-keeping unit (sku) is unique key to all product databases. */ public String sku;
- /** Number of identical units to be purchased. */ public int units=1;
- /** Has this line item passed all validation tests? */ public abstract boolean validItem();
- /** Price of a single item. */ public abstract int getUnitPrice(AccountType accountType);
- /** Extended price for number of units */ public int getExtendedPrice(AccountType accountType)
- {
- } return units * this.getUnitPrice(accountType);
- // Dimensions for packing and shipping (required of all top-level items)
- /** Weight in grams */ public abstract int getWeightGm();
- /** Height in centimeters */ public abstract int getHeightCm();
- /** Width in Centimeters. */ public abstract int getWidthCm();
- /** Depth in Centimeters */ public abstract int getDepthCm();
- }
Figure 15.16: Part of a Java implementation of the abstract class LineItem.

<!-- p.328 -->
Testing Object-Oriented Software
- Method
- Intra funct
- Intra struct
- Inter funct
- Inter struct
- ⟨TSLI1,N⟩
- ⟨TSLI2,N⟩
- ⟨TSLI3,N⟩
- ⟨TSLI4,N⟩
- LineItem
- ⟨TSvI1,N⟩
- ⟨−,−⟩
- ⟨−,−⟩
- ⟨−,−⟩ validItem
- ⟨TS′
- ⟨TS′
- ⟨TSgUP1,Y⟩ gUP2,Y⟩
- ⟨TSgUP3,Y⟩ gUP4,Y⟩ getUnitPrice
- ⟨TSgXP1,N⟩
- ⟨TSgXP2,N⟩
- ⟨TSgXP3,N⟩
- ⟨TSgXP4,N⟩ getExtendedPrice
- ⟨TSgWG1,N⟩
- ⟨−,−⟩
- ⟨−,−⟩
- ⟨−,−⟩ getWeightGm
- ⟨TSgHC1,N⟩
- ⟨−,−⟩
- ⟨−,−⟩
- ⟨−,−⟩ getHeightCm
- ⟨TSgWC1,N⟩
- ⟨−,−⟩
- ⟨−,−⟩
- ⟨−,−⟩ getWidthCm
- ⟨TSgDC1,N⟩
- ⟨−,−⟩
- ⟨−,−⟩
- ⟨−,−⟩ getDepthCm
- ⟨TS′
- ⟨TS′
- ⟨TS′
- ⟨TS′
- CM1,Y⟩
- CM2,Y⟩
- CM3,Y⟩
- CM4,Y⟩
- CompositeItem
Table 15.6: Testing history for class CompositeItem. New test sets are marked with a prime.
abstract recursive methods do not need to be retested. Thus the old test sets are copied into the new table and marked as not-to-be-executed. Redefined and abstract redefined methods must be retested, so we add new test cases and mark them to be executed.
- Table 15.6 shows the testing history for class CompositeItem that specializes class
LineItem. The code of class CompositeItem is shown in Figure 15.17. Class CompositeItem adds a constructor, and thus we add a line to the testing history that indicates the four sets of test cases to be added and executed. It redefines method getUnitPrice, which was virtual in class LineItem: the functional test cases derived for class LineItem are thus executed, and new structural test cases are added. All other classes are inherited, and thus the testing history reports all test cases and marks them as not-to-be-executed.
- The testing history approach reduces the number of tests to be executed, but requires extra effort of keeping track of testing activities. Effort is repaid mainly when it is possible to avoid designing new test cases, but when the cost of executing test cases is high (e.g., because the test requires interaction with an external device or a human)
the savings in test execution cost can also be significant. If the cost of executing test cases is negligible, it may be cheaper to simply retest all classes regardless of the tests executed on the ancestors.

#### Genericity
Generics, also known as parameterized types or (in C++) as templates, are an important tool for building reusable components and libraries.
- A generic class (say, linked lists) is designed to be instantiated with many different parameter types (e.g.,
LinkedList<String> and LinkedList<Integer>). We can test only instantiations, not the generic class itself, and we may not know in advance all the different ways a generic class might be instantiated.
- A generic class is typically designed to behave consistently over some set of permitted parameter types. Therefore the testing (and analysis) job can be broken into two parts: showing that some instantiation is correct and showing that all permitted instantiations behave identically.

<!-- p.329 -->
- Genericity package Orders;
import Accounts.AccountType;
import Prices.Pricelist;
import java.util.*;
- /**
- * A composite line item includes a "wrapper" item for the whole
- * bundle and a set of zero or more component items.
- */ public abstract class CompositeItem extends LineItem {
- /**
- * A composite item has some unifying name and base price
- * (which might be zero) and has zero or more additional parts,
- * which are themselves line items.
- */ private Vector parts = new Vector();
- /**
- * Constructor from LineItem, links to an encompassing Order.
- */ public CompositeItem(Order order) { super( order);
- } public int getUnitPrice(AccountType accountType) {
- Pricelist prices = new Pricelist(); int price = prices.getPrice(sku, accountType);
for (Enumeration e = parts.elements(); e.hasMoreElements(); )
- {
- LineItem i = (LineItem) e.nextElement(); price += i.getUnitPrice(accountType);
- } return price;
- }
- }
- Figure 15.17: Part of a Java implementation of class CompositeItem.

<!-- p.330 -->
Testing Object-Oriented Software
- Testing a single instantiation raises no particular problems, provided we have source code for both the generic class and the parameter class. Roughly speaking, we can design test cases as if the parameter were copied textually into the body of the generic class.
- Consider first the case of a generic class that does not make method calls on, nor access fields of, its parameters. Ascertaining this property is best done by inspecting the source code, not by testing it. If we can nonetheless conjecture some ways in which the generic and its parameter might interact (e.g., if the generic makes use of some service that a parameter type might also make use of, directly or indirectly), then we should design test cases aimed specifically at detecting such interaction.
- Gaining confidence in an unknowable set of potential instantiations becomes more difficult when the generic class does interact with the parameter class. For example,
Java (since version 1.5) has permitted a declaration like this:
- class PriorityQueue<Elem implements Comparable> { . . .}
- The generic PriorityQueue class will be able to make calls on the methods of interface Comparable. Now the behavior of PriorityQueue<E> is not independent of E, but it should be dependent only in certain very circumscribed ways, and in particular it should behave correctly whenever E obeys the requirements of the contract implied by
Comparable.
- The contract imposed on permitted parameters is a kind of specification, and specification-based (functional) test selection techniques are an appropriate way to select representative instantiations of the generic class. For example, if we read the interface specification for java.lang.Comparable, we learn that most but not all classes that implement Comparable also satisfy the rule
- (x.compareTo(y) == 0) == (x.equals(y))
Explicit mention of this condition strongly suggests that test cases should include instantiations with classes that do obey this rule (class String, for example) and others that do not (e.g., class BigDecimal with two BigDecimal values 4.0 and 4.00).

#### Exceptions
Programs in modern object-oriented languages use exceptions to separate handling of error cases from the primary program logic, thereby simplifying normal control flow. Exceptions also greatly reduce a common class of faults in languages without exception-handling constructs. One of the most common faults in C programs, for example, is neglecting to check for the error indications returned by a C function. In a language like Java, an exception is certain to interrupt normal control flow.
- The price of separating exception handling from the primary control flow logic is introduction of implicit control flows. The point at which an exception is caught and handled may be far from the point at which it is thrown. Moreover, the association of exceptions with handlers is dynamic. In most object-oriented languages and procedural

<!-- p.331 -->
- Exceptions languages that provide exception handling, an exception propagates up the stack of calling methods until it reaches a matching handler.
Since exceptions introduce a kind of control flow, one might expect that it could be treated like other control flow in constructing program models and deriving test cases.
However, treating every possible exception this way would create an unwieldy control flow graph accounting for potential exceptions at every array subscript reference, every memory allocation, every cast, and so on, and these would be multiplied by matching them to every handler that could appear immediately above them on the call stack.
Worse, many of these potential exceptions are actually impossible, so the burden would not be just in designing test cases for each of them but in deciding which can actually occur. It is more practical to consider exceptions separately from normal control flow in test design.
We can dismiss from consideration exceptions triggered by program errors signaled by the underlying system (subscript errors, bad casts, etc.), since exercising these exceptions adds nothing to other efforts to prevent or find the errors themselves. If a method A throws an exception that indicates a programming error, we can take almost the same approach. However, if there are exception handlers for these program error exceptions, such as we may find in fault-tolerant programs or in libraries that attempt to maintain data consistency despite errors in client code, then it is necessary to test the error recovery code (usually by executing it together with a stub class with the programming error). This is different and much less involved than testing the error recovery code coupled with every potential point at which the error might be present in actual code.
Exceptions that indicate abnormal cases but not necessarily program errors (e.g., exhaustion of memory or premature end-of-file) require special treatment. If the handler for these is local (e.g., a Java try block with an exception handler around a group of file operations), then the exception handler itself requires testing. Whether to test each individual point where exceptions bound to the same handler might be raised (e.g., each individual file operation within the same try block) is a matter of judgment.
The remaining exceptions are those that are allowed to propagate beyond the local context in which they are thrown. For example, suppose method A makes a call to method B, within a Java try block with an exception handler for exceptions of class E.
Suppose B has no exception handler for E and makes a call to method C, which throws
E. Now the exception will propagate up the chain of method calls until it reaches the handler in A. There could be many such chains, which depend in part on overriding inherited methods, and it is difficult (sometimes even impossible) to determine all and only the possible pairings of points where an exception is thrown with handlers in other methods.
Since testing all chains through which exceptions can propagate is impractical, it is best to make it unnecessary. A reasonable design rule to enforce is that, if a method propagates an exception without catching it, the method call should have no other effect. If it is not possible to ensure that method execution interrupted by an exception has no effect, then an exception handler should be present (even if it propagates the same exception by throwing it again). Then, it should suffice to design test cases to exercise each point at which an exception is explicitly thrown by application code, and each handler in application code, but not necessarily all their combinations.

<!-- p.332 -->
Testing Object-Oriented Software

#### Open Research Issues
Many problems involved in test and analysis of object-oriented systems are still open.
Most results about functional testing refer to a subset of UML and to algebraic specifications. Additional work is needed to complete the available methods to cope with all aspects of object-oriented systems and different specification approaches.
- The few techniques for structural testing disclose a wide set of problems that need additional investigation. We need additional experimental data about the effectiveness of the available techniques and better ways to cope with interclass testing.
- Test and analysis problems of many features that characterize object-oriented systems, such as exceptions, polymorphism, dynamic binding, and inheritance, have been investigated only partially and need additional work. Despite a good deal of experience with object-oriented design, we still have little information about common faults, and we lack fault taxonomies.

#### Further Reading
Many recent books on software testing and software engineering address object-oriented software to at least some degree. The most complete book-length account of current methods is Binder's Testing Object Oriented Systems [Bin00].
- Structural state-based testing is discussed in detail by Buy, Orso, and Pezz`e [BOP00].
The data flow approach to testing software with polymorphism and dynamic binding was initially proposed by Orso [Ors98]. Harrold, McGregor, and Fitzpatrick [HMF92]
provide a detailed discussion of the use of testing histories for selecting test cases for subclasses.
- Th´evenod-Fosse and Waeselynck describe statistical testing using statechart specifications [TFW93]. An excellent paper by Doong and Frankl [DF94] introduces equivalent scenarios. Although Doong and Frankl discuss their application with algebraic specifications (which are not much used in practice), the value of the approach does not hinge on that detail.

#### Related Topics
Basic functional and structural testing strategies are treated briefly here, and readers who have not already read Chapters 10, 11, and 12 will find there a more thorough presentation of the rationale and basic techniques for those approaches. Chapters 13 and
14 likewise present the basic data flow and model-based testing approaches in more detail. As integration testing progresses beyond small clusters of classes to major subsystems and components, the interclass testing techniques described in this chapter will become less relevant, and component testing techniques presented in Chapter 21 more important. The system and acceptance testing techniques described in Chapter 22 are as appropriate to object-oriented software as they are to mixed and purely procedural software systems.

<!-- p.333 -->
- Exceptions

#### Exercises
15.1. The set of test cases given in Table 15.1 is not the smallest test suite that satisfies the transition coverage criterion for the finite state machine (FSM) of Figure 15.7.
- (a) Derive a smaller set of test cases that satisfy the transition coverage crite- rion for the FSM.
- (b) Compare the two sets of test cases. What are the advantages of each?
- (c) Derive a suite of test cases that satisfies the simple transition coverage cri- terion but does not satisfy the transition coverage criterion.
15.2. The test cases given in Table 15.1 assume that transitions not given explicitly are "don't care," and thus we do not exercise them. Modify the test suite, first assuming that omitted transitions are "error" transitions. Next, modify the same test suite, but instead assuming that the omitted transitions are "self" transitions.
Are the two modified test suites different? Why or why not?
15.3. Generate at least one equivalent and one nonequivalent scenario for at least one of the test cases TCA,...,TCE of Table 15.1.
15.4. A canonical representation is a unique representation of a set of equivalent objects. For example, {a,a,c,b}, {c,b,a}, and {a,b,c} are all representations of the same mathematical set object. If we choose a lexicographically sorted representation without duplicates as a canonical representation, then we will use
{a,b,c} as the unique way of writing that set.
Imagine we are using the equivalent scenarios approach to test a hash table class.
Why might we want a toString method that returns a canonical representation of the table? Give an example of a test case in which you might use it.

<!-- p.334 -->
Testing Object-Oriented Software
