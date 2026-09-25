# Pezzè & Young — Software Testing and Analysis: Process, Principles and Techniques — Chương 5: Finite Models

> Nguồn: `Software Testing and Analysis - Process, Principles and Techniques.pdf` — trang 77–98 (PDF 564 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.77 -->

### Chapter 5

## Finite Models
From wind-tunnels to Navier-Stokes equations to circuit diagrams to finite-element models of buildings, engineers in all fields of engineering construct and analyze models. Fundamentally, modeling addresses two problems in engineering. First, analysis and test cannot wait until the actual artifact is constructed, whether that artifact is a building or a software system. Second, it is impractical to test the actual artifact as thoroughly as we wish, whether that means subjecting it to all foreseeable hurricane and earthquake forces, or to all possible program states and inputs. Models permit us to start analysis earlier and repeat it as a design evolves, and allows us to apply analytic methods that cover a much larger class of scenarios than we can explicitly test.
Importantly, many of these analyses may be automated.
This chapter presents some basic concepts in models of software and some families of models that are used in a wide variety of testing and analysis techniques. Several of the analysis and testing techniques described in subsequent chapters use and specialize these basic models. The fundamental concepts and trade-offs in the design of models is necessary for a full understanding of those test and analysis techniques, and is a foundation for devising new techniques and models to solve domain-specific problems.

#### Overview
A model is a representation that is simpler than the artifact it represents but preserves
- model (or at least approximates) some important attributes of the actual artifact. Our concern in this chapter is with models of program execution, and not with models of other (equally important) attributes such as the effort required to develop the software or its usability. A good model of (or, more precisely, a good class of models) must typically be:
Compact: A model must be representable and manipulable in a reasonably compact form. What is "reasonably compact" depends largely on how the model will be used. Models intended for human inspection and reasoning must be small enough to be comprehensible. Models intended solely for automated analysis

<!-- p.78 -->
Finite Models
- may be far too large and complex for human comprehension, but must still be sufficiently small or regular for computer processing.
Predictive: A model used in analysis or design must represent some salient charac-
- teristics of the modeled artifact well enough to distinguish between "good" and
- "bad" outcomes of analysis, with respect to those characteristics.
- Typically, no single model represents all characteristics well enough to be useful for all kinds of analysis. One does not, for example, use the same model to predict airflow over an aircraft fuselage and to design internal layout for efficient passenger loading and safe emergency exit.
Semantically meaningful: Beyond distinguishing between predictions of success and
- failure, it is usually necessary to interpret analysis results in a way that permits diagnosis of the causes of failure. If a finite-element model of a building predicts collapse in a category five hurricane, we want to know enough about that col- lapse to suggest revisions to the design. Likewise, if a model of an accounting system predicts a failure when used concurrently by several clients, we need a description of that failure sufficient to suggest possible revisions.
Sufficiently general: Models intended for analysis of some important characteristic
- (e.g., withstanding earthquakes or concurrent operation by many clients) must be general enough for practical use in the intended domain of application.
- We may sometimes tolerate limits on design imposed by limitations of our mod- eling and analysis techniques.
- For example, we may choose a conventional bridge design over a novel design because we have confidence in analysis tech- niques for the former but not the latter, and we may choose conventional con- currency control protocols over novel approaches for the same reason. However, if a program analysis technique for C programs is applicable only to programs without pointer variables, we are unlikely to find much use for it.
- Since design models are intended partly to aid in making and evaluating design decisions, they should share these characteristics with models constructed primarily for analysis. However, some kinds of models — notably the widely used UML design notations — are designed primarily for human communication, with less attention to semantic meaning and prediction.
- Models are often used indirectly in evaluating an artifact. For example, some models are not themselves analyzed, but are used to guide test case selection. In such cases, the qualities of being predictive and semantically meaningful apply to the model together with the analysis or testing technique applied to another artifact, typically the actual program or system.

<!-- p.79 -->
- Overview

#### Graph Representations
- We often use directed graphs to represent models of programs. Usually we draw them as "box and arrow" diagrams, but to reason about them it is important to un- derstand that they have a well-defined mathematical meaning, which we review here.
- A directed graph is composed of a set of nodes N and a relation E on the set (that is, a set of ordered pairs), called the edges. It is conventional to draw the nodes as points or shapes and to draw the edges as arrows. For example:
- Nodes: {a,b,c}
- Drawn as
- Or drawn as
- Edges: {(a,b),(a,c),(c,a)}
- Typically, the nodes represent entities of some kind, such as procedures or classes or regions of source code. The edges represent some relation among the entities. For example, if we represent program control flow using a directed graph model, an edge
- (a,b) would be interpreted as the statement "program region a can be directly followed by program region b in program execution."
- We can label nodes with the names or descriptions of the entities they represent. If nodes a and b represent program regions containing assignment statements, we might draw the two nodes and an edge (a,b) connecting them in this way:
x = y + z;
a = f(x),
- Sometimes we draw a single diagram to represent more than one directed graph, drawing the shared nodes only once. For example, we might draw a single diagram in which we express both that class B extends (is a subclass of) class A and that class B has a field that is an object of type C. We can do this by drawing edges in the "extends"
relation differently than edges in the "includes" relation.
- Nodes and edges of
- Nodes and edges of
- Drawn together
- "extends" relation
- "includes" relation
- A
- ⟨{A,B,C},{(A,B)}⟩
- ⟨{A,B,C},{(B,C)}⟩
- B
- C
- Drawings of graphs can be refined in many ways, for example, depicting some re- lations as attributes rather than directed edges. Important as these presentation choices may be for clear communication, only the underlying sets and relations matter for rea- soning about models.

<!-- p.80 -->
Finite Models
- (1a)
- (1b)
- (2a)
- (2b)
Figure 5.1: Abstraction elides details of execution states and in so doing may cause an abstract model execution state to represent more than one concrete program execution state. In the illustration, program state is represented by three attributes, each with two possible values, drawn as light or dark circles. Abstract model states retain the first two attributes and elide the third. The relation between (1a) and (1b) illustrates coarsening of the execution model, since the first and third program execution steps modify only the omitted attribute. The relation between (2a) and (2b) illustrates introduction of nondeterminism, because program execution states with different successor states have been merged.

#### Finite Abstractions of Behavior
A single program execution can be viewed as a sequence of states alternating with actions (e.g., machine operations).1 The possible behaviors of a program are a set of such sequences. If we abstract from the physical limits of a particular machine, for all but the most trivial programs the set of possible execution sequences is infinite. That whole set of states and transitions is called the state space of the program. Models of state space program execution are abstractions of that space.
- States in the state space of program execution are related to states in a finite model of execution by an abstraction function. Since an abstraction function suppresses some details of program execution, it lumps together execution states that differ with respect to the suppressed details but are otherwise identical. Figure 5.1 illustrates two effects of abstraction: The execution model is coarsened (sequences of transitions are collapsed into fewer execution steps), and nondeterminism is introduced (because information required to make a deterministic choice is sacrificed).
- Finite models of program execution are inevitably imperfect. Collapsing the po1We put aside, for the moment, the possibility of parallel or concurrent execution. Most but not all models of concurrent execution reduce it to an equivalent serial execution in which operation by different procedures are interleaved, but there also exist models for which our treatment here is insufficient.

<!-- p.81 -->
- Control Flow Graphs if (...)
switch(...) {
- False
- True case ...:
- "else"
- "then" block block case ...:
break;
while (...) { default:
- True
- False loop
- } body
Figure 5.2: Building blocks for constructing intraprocedural control flow graphs.
Other control constructs are represented analogously. For example, the for construct of C, C++, and Java is represented as if the initialization part appeared before a while loop, with the increment part at the end of the while loop body.
tentially infinite states of actual execution into a finite number of representative model states necessarily involves omitting some information. While one might hope that the omitted information is irrelevant to the property one wishes to verify, this is seldom completely true. In Figure 5.1, parts 2(a) and 2(b) illustrate how abstraction can cause a set of deterministic transitions to be modeled by a nondeterministic choice among transitions, thus making the analysis imprecise. This in turn can lead to "false alarms"
in analysis of models.

#### Control Flow Graphs
It is convenient and intuitive to construct models whose states are closely related to locations in program source code. In general, we will associate an abstract state with a whole region (that is, a set of locations) in a program. We know that program source code is finite, so a model that associates a finite amount of information with each of a finite number of program points or regions will also be finite.
Control flow of a single procedure or method can be represented as an intraprocedural control flow graph, often abbreviated as control flow graph or CFG. The intra-
- ∆control flow graph procedural control flow graph is a directed graph in which nodes represent regions of the source code and directed edges represent the possibility that program execution proceeds from the end of one region directly to the beginning of another, either through sequential execution or by a branch. Figure 5.2 illustrates the representation of typical control flow constructs in a control flow graph.
In terms of program execution, we can say that a control flow graph model retains

<!-- p.82 -->
Finite Models some information about the program counter (the address of the next instruction to be executed), and elides other information about program execution (e.g., the values of variables). Since information that determines the outcome of conditional branches is elided, the control flow graph represents not only possible program paths but also some paths that cannot be executed. This corresponds to the introduction of nondeterminism illustrated in Figure 5.1.
- The nodes in a control flow graph could represent individual program statements, or even individual machine operations, but it is desirable to make the graph model as compact and simple as possible. Usually, therefore, nodes in a control flow graph model of a program represent not a single point but rather a basic block, a maximal program region with a single entry and single exit point.
∆basic block
- A basic block typically coalesces adjacent, sequential statements of source code, but in some cases a single syntactic program statement is broken across basic blocks to model control flow within the statement. Figures 5.3 and 5.4 illustrate construction of a control flow graph from a Java method. Note that a sequence of two statements within the loop has been collapsed into a single basic block, but the for statement and the complex predicate in the if statement have been broken across basic blocks to model their internal flow of control.
- Some analysis algorithms are simplified by introducing a distinguished node to represent procedure entry and another to represent procedure exit. When these distinguished start and end nodes are used in a CFG, a directed edge leads from the start node to the node representing the first executable block, and a directed edge from each procedure exit (e.g., each return statement and the last sequential block in the program)
to the distinguished end node. Our practice will be to draw a start node identified with the procedure or method signature, and to leave the end node implicit.
- The intraprocedural control flow graph may be used directly to define thoroughness criteria for testing (see Chapters 9 and 12). Often the control flow graph is used to define another model, which in turn is used to define a thoroughness criterion. For example, some criteria are defined by reference to linear code sequences and jumps (LCSAJs), which are essentially subpaths of the control flow graph from one branch to another. Figure 5.5 shows the LCSAJs derived from the control flow graph of Figure 5.4.
- For use in analysis, the control flow graph is usually augmented with other information. For example, the data flow models described in the next chapter are constructed using a CFG model augmented with information about the variables accessed and modified by each program statement.
- Not all control flow is represented explicitly in program text. For example, if an empty string is passed to the collapseNewlines method of Figure 5.3, the exception java.lang.StringIndexOutOfBoundsException will be thrown by String.charAt, and execution of the method will be terminated. This could be represented in the CFG as a directed edge to an exit node. However, if one includes such implicit control flow edges for every possible exception (for example, an edge from each reference that might lead to a null pointer exception), the CFG becomes rather unwieldy.
- More fundamentally, it may not be simple or even possible to determine which of the implicit control flow edges can actually be executed. We can reason about the call to argStr.charAt(cIdx) within the body of the for loop and determine that cIdx must

<!-- p.83 -->
- Control Flow Graphs
- /**
- * Remove/collapse multiple newline characters.
- *
- * @param String string to collapse newlines in.
- * @return String
- */ public static String collapseNewlines(String argStr)
- { char last = argStr.charAt(0);
- StringBuffer argBuf = new StringBuffer(); for (int cIdx = 0 ; cIdx < argStr.length(); cIdx++)
- { char ch = argStr.charAt(cIdx);
if (ch != '\n' || last != '\n')
- { argBuf.append(ch);
last = ch;
- }
- } return argBuf.toString();
- }
Figure 5.3:
- A Java method to collapse adjacent newline characters, from the
StringUtilities class of the Velocity project of the open source Apache project. (c) 2001
Apache Software Foundation, used with permission.

<!-- p.84 -->
Finite Models
- b1 public static String collapseNewlines(String argStr)
- { b2 char last = argStr.charAt(0);
- StringBuffer argBuf = new StringBuffer(); for (int cIdx = 0 ;
cIdx < argStr.length();
b3
- False
- True jX b4
- { char ch = argStr.charAt(cIdx);
if (ch != '\n'
- True
- False jT
- || last != '\n') b5
- True
- { jE b6 argBuf.append(ch);
last = ch;
- }
- False
- } b7 cIdx++)
jL b8 return argBuf.toString();
- }
Figure 5.4: A control flow graph corresponding to the Java method in Figure 5.3. The for statement and the predicate of the if statement have internal control flow branches, so those statements are broken across basic blocks.
- From
- Sequence of Basic Blocks
- To entry b1 b2 b3 jX entry b1 b2 b3 b4 jT entry b1 b2 b3 b4 b5 jE entry b1 b2 b3 b4 b5 b6 b7 jL jX b8 return jL b3 b4 jT jL b3 b4 b5 jE jL b3 b4 b5 b6 b7 jL
Figure 5.5: Linear code sequences and jumps (LCSAJs) corresponding to the Java method in Figure 5.3 and the control flow graph in Figure 5.4. Note that proceeding to the next sequential basic block is not considered a "jump" for purposes of identifying
LCSAJs.

<!-- p.85 -->
- Call Graphs always be within bounds, but we cannot reasonably expect an automated tool for extracting control flow graphs to perform such inferences. Whether to include some or all implicit control flow edges in a CFG representation therefore involves a trade-off between possibly omitting some execution paths or representing many spurious paths.
Which is preferable depends on the uses to which the CFG representation will be put.
Even the representation of explicit control flow may differ depending on the uses to which a model is put. In Figure 5.3, the for statement has been broken into its constituent parts (initialization, comparison, and increment for next iteration), each of which appears at a different point in the control flow. For some kinds of analysis, this breakdown would serve no useful purpose. Similarly, a complex conditional expression in Java or C is executed by "short-circuit" evaluation, so the single expression i > 0 && i < 10 can be broken across two basic blocks (the second test is not executed if the first evaluates to false). If this fine level of execution detail is not relevant to an analysis, we may choose to ignore short-circuit evaluation and treat the entire conditional expression as if it were fully evaluated.

#### Call Graphs
The intraprocedural control flow graph represents possible execution paths through a single procedure or method. Interprocedural control flow can also be represented as a directed graph. The most basic model is the call graph, in which nodes represent procedures (methods, C functions, etc.) and edges represent the "calls" relation. For example, a call graph representation of the program that includes the collapseNewlines method above would include a node for StringUtils.collapseNewlines with a directed edge to method String.charAt.
Call graph representations present many more design issues and trade-offs than intraprocedural control flow graphs; consequently, there are many variations on the basic call graph representation. For example, consider that in object-oriented languages, method calls are typically made through object references and may be bound to methods in different subclasses depending on the current binding of the object. A call graph for programs in an object-oriented language might therefore represent the calls relation to each of the possible methods to which a call might be dynamically bound. More often, the call graph will explicitly represent only a call to the method in the declared class of an object, but it will be part of a richer representation that includes inheritance relations. Constructing an abstract model of executions in the course of analysis will involve interpreting this richer structure.
Figure 5.6 illustrates overestimation of the calls relation due to dynamic dispatch.
The static call graph includes calls through dynamic bindings that never occur in execution. The call graph includes an (impossible) call from A.check() to C.foo() because
A.foo() calls myC.foo() and myC's declared class is C. However, since myC is always an object of subclass S, and S overrides foo(), the call to myC.foo() can only reach S.foo().
In this case a more precise analysis could show that myC is always bound to an object of subclass S, but in general such precision is expensive or even impossible.
If a call graph model represents different behaviors of a procedure depending on where the procedure is called, we call it context-sensitive. For example, a context-

<!-- p.86 -->
Finite Models
- public class C { public static C cFactory(String kind) { if (kind == "C") return new C();
if (kind == "S") return new S();
return null;
- } void foo() {
- System.out.println("You called the parent's method");
- } public static void main(String args[]) {
- (new A()).check();
- }
- } class S extends C { void foo() {
- System.out.println("You called the child's method");
- }
- } class A { void check() {
- C myC = C.cFactory("S"); myC.foo();
- }
- }
- A.check()
- S.foo
- C.cFactory(String)
- C.foo
Figure 5.6: Overapproximation in a call graph. Although the method A.check() can never actually call C.foo(), a typical call graph construction will include it as a possible call.

<!-- p.87 -->
- Finite State Machines sensitive model of collapseNewlines might distinguish between one call in which the argument string cannot possibly be empty, and another in which it could be. Contextsensitive analyses can be more precise than context-insensitive analyses when the model includes some additional information that is shared or passed among procedures. Information not only about the immediate calling context, but about the entire chain of procedure calls may be needed, as illustrated in Figure 5.7. In that case the cost of context-sensitive analysis depends on the number of paths from the root (main program) to each lowest level procedure. The number of paths can be exponentially larger than the number of procedures, as illustrated in Figure 5.8.
The Java compiler uses a typical call graph model to enforce the language rule that all checked exceptions are either handled or declared in each method. The throws clauses in a method declaration are provided by the programmer, but if they were not, they would correspond exactly to the information that a context insensitive analysis of exception propagation would associate with each procedure (which is why the compiler can check for completeness and complain if the programmer omits an exception that can be thrown).

#### Finite State Machines
Most of the models discussed above can be extracted from programs. Often, though, models are constructed prior to or independent of source code, and serve as a kind of specification of allowed behavior. Finite state machines of various kinds are particularly widely used.
In its simplest form, a finite state machine (FSM) is a finite set of states and a set of transitions among states, that is, a directed graph in which nodes represent program states and edges represent operations that transform one program state into another.
Since there may be infinitely many program states, the finite set of state nodes must be an abstraction of the concrete program states.
A transition from one state node a to another state node b denotes the possibility that a concrete program state corresponding to a can be followed immediately by a concrete program state corresponding to b. Usually we label the edge to indicate a program operation, condition, or event associated with the transition. We may label transitions with both an external event or a condition (what must happen or be true for the program to make a corresponding state change) and with a program operation that can be thought of as a "response" to the event. Such a finite state machine with event
/ response labels on transitions is called a Mealy machine.
- Mealy machine
Figure 5.9 illustrates a specification for a converter among Dos, Unix, and Macintosh line end conventions in the form of a Mealy machine. An "event" for this specification is reading a character or encountering end-of-file. The possible input characters are divided into four categories: carriage return, line feed, end-of-file, and everything else. The states represent both program control points and some information that may be stored in program variables.
There are three kinds of correctness relations that we may reason about with respect to finite state machine models, illustrated in Figure 5.10. The first is internal properties, such as completeness and determinism. Second, the possible executions of a model,

<!-- p.88 -->
Finite Models
- public class Context { public static void main(String args[]) {
- Context c = new Context(); c.foo(3);
c.bar(17);
- } void foo(int n) { int[]
myArray = new int[ n ];
depends( myArray, 2) ;
- } void bar(int n) { int[]
myArray = new int[ n ];
depends( myArray, 16) ;
- } void depends( int[] a, int n ) { a[n] = 42;
- }
- } main main
- C.foo
- C.bar
- C.foo(3)
- C.bar(17)
- C.depends
- C.depends(int[3],a,2)
- C.depends(int[17],a,16)
Figure 5.7: The Java code above can be represented by the context-insensitive call graph at left. However, to capture the fact that method depends never attempts to store into a nonexistent array element, it is necessary to represent parameter values that differ depending on the context in which depends is called, as in the context-sensitive call graph on the right.

<!-- p.89 -->
- Finite State Machines
- A
- (1 context: A)
- B
- C
- (2 contexts: AB, AC)
- D
- E
- (4 contexts: ABD, ABE, ACD, ACE)
- F
- G
- (8 contexts: ...)
- H
- I
- (16 calling contexts: ...)
- J
Figure 5.8: The number of paths in a call graph — and therefore the number of calling contexts in a context-sensitive analysis — can be exponentially larger than the number of procedures, even without recursion.

<!-- p.90 -->
Finite Models

#### Duals
In a control flow graph, nodes are associated with program regions, that is, with blocks of program code that perform computation. In a finite state machine representation, computations are associated with edges rather than nodes. This difference is unimportant, because one can always exchange nodes with edges without any loss of information, as illustrated by the following CFG and FSM representations:
A
- A
B
- B
- D
C
D
- C
- E
E
- F
F
- G
G
The graph on the right is called the dual of the graph on the left. Taking the dual of the graph on the right, one obtains again the graph on the left.
The choice between associating nodes or edges with computations performed by a program is only a matter of convention and convenience, and is not an important difference between CFG and FSM models. In fact, aside from this minor difference in customary presentation, the control flow graph is a particular kind of finite state machine model in which the abstract states preserve some information about control flow (program regions and their execution order) and elide all other information about program state.

<!-- p.91 -->
- Finite State Machines
- Other char
- LF_ apend emit
- LF_ emit e w
- Empty
- Within buffer line
- Other char append
- Other char
- CR_
- EOF append
- LF emit emit
- CR_ emit l d
- Looking for
- Done optional DOS LF
- EOF
- EOF
- LF
- CR
- EOF other e e / emit l / emit d / – w / append w e / emit l / emit d / emit w / append l e / – d / – w / append
Figure 5.9: Finite state machine (Mealy machine) description of line-end conversion procedure, depicted as a state transition diagram (top) and as a state transition table (bottom). An omission is obvious in the tabular representation, but easy to overlook in the state transition diagram.

<!-- p.92 -->
Finite Models
- Program
- FSM Model public static Table1
- (a)
- (x) getTable1() { if (ref == null) {
- (b)
- (y) synchronized(Table1) {
- Required if (ref == null){
- (c) ref = new Table1();
- Properties ref.initialize();
- (d)
- }
- }
- (e)
- } return ref;
- (f)
- }...
- The model is syntactically
- The model accurately well-fromed, consistent,
- The model satisfies represents the program and complete the specification
Figure 5.10: Correctness relations for a finite state machine model. Consistency and completeness are internal properties, independent of the program or a higher-level specification. If, in addition to these internal properties, a model accurately represents a program and satisfies a higher-level specification, then by definition the program itself satisfies the higher-level specification.
described by paths through the FSM, may satisfy (or not) some desired property. Third, the finite state machine model should accurately represent possible behaviors of the program. Equivalently, the program should be a correct implementation of the finite state machine model. We will consider each of the three kinds of correctness relation in turn with respect to the FSM model of Figure 5.9.
- Many details are purposely omitted from the FSM model depicted in Figure 5.9, but it is also incomplete in an undesirable way. Normally, we require a finite state machine specification to be complete in the sense that it prescribes the allowed behavior(s) for any possible sequence of inputs or events. For the line-end conversion specification, the state transition diagram does not include a transition from state l on carriage return;
that is, it does not specify what the program should do if it encounters a carriage return immediately after a line feed.
- An alternative representation of finite state machines, including Mealy machines, is the state transition table, also illustrated in Figure 5.9. There is one row in the transition table for each state node and one column for each event or input. If the FSM is complete and deterministic, there should be exactly one transition in each table entry. Since this table is for a Mealy machine, the transition in each table entry indicates both the next state and the response (e.g., d / emit means "emit and then proceed to state d"). The omission of a transition from state l on a carriage return is glaringly obvious when the state transition diagram is written in tabular form.
- Analysis techniques for verifying properties of models will be presented in subsequent chapters. For the current example, we illustrate with informal reasoning. The desired property of this program and of its FSM models is that, for every possible execution, the output file is identical to the input file except that each line ending is replaced by the line-end convention of the target format. Note, however, that the emit

<!-- p.93 -->
- Finite State Machines action is responsible for emitting a line ending along with whatever text has been accumulated in a buffer. While emit is usually triggered by a line ending in the input, it is also used to reproduce any text in the buffer when end-of-file is reached. Thus, if the last line of an input file is not terminated with a line ending, a line ending will nonetheless be added. This discrepancy between specification and implementation is somewhat easier to detect by examining the FSM model than by inspecting the program text.
To consider the third kind of correctness property, consistency between the model and the implementation, we must define what it means for them to be consistent. The most general way to define consistency is by considering behaviors. Given a way to compare a sequence of program actions to a path through the finite state machine (which in general will involve interpreting some program events and discarding others), a program is consistent with a finite state machine model if every possible program execution corresponds to a path through the model.2
Matching sequences of program actions to paths through a finite state machine model is a useful notion of consistency if we are testing the program, but it is not a practical way to reason about all possible program behaviors. For that kind of reasoning, it is more helpful to also require a relation between states in the finite state machine model and concrete program execution states.
It should be possible to describe the association of concrete program states with abstract FSM states by an abstraction function. The abstraction function maps each concrete program state to exactly one FSM state. Moreover, if some possible step op in program execution takes the concrete program state from some state before to some state after, then one of two conditions must apply: If the FSM model does not include transitions corresponding to op, then program state before and program state after must be associated with the same abstract state in the model. If the FSM does include transitions corresponding to op, then there must be a corresponding transition in the FSM model that connects program state before to program state after.
Using the second notion of conformance, we can reason about whether the implementation of the line-end conversion program of Figure 5.11 is consistent with the FSM of Figure 5.9 or Figure 5.12. Note that, in contrast to the control flow graph models considered earlier, most of the interesting "state" is in the variables pos and atCR. We posit that the abstraction function might be described by the following table:
- Abstract state
- Concrete state
- Lines atCR pos e (Empty buffer)
- > 0 w (Within line)
l (Looking for LF)
d (Done)
2As with other abstraction functions used in reasoning about programs, the mapping is from concrete representation to abstract representation, and not from abstract to concrete. This is because the mapping from concrete to abstract is many-to-one, and its inverse is therefore not a mathematical function (which by definition maps each object in the domain set into a single object in the range).

<!-- p.94 -->
Finite Models
- /** Convert each line from standard input */ void transduce() {
- #define BUFLEN 1000 char buf[BUFLEN];
- /* Accumulate line into this buffer
- */ int pos = 0;
- /* Index for next character in buffer */ char inChar; /* Next character from input */ int atCR = 0; /* 0="within line", 1="optional DOS LF" */ while ((inChar = getchar()) != EOF ) { switch (inChar) { case LF:
if (atCR) {
- /* Optional DOS LF */ atCR = 0;
- } else {
- /* Encountered CR within line */ emit(buf, pos);
pos = 0;
- } break;
case CR:
emit(buf, pos);
pos = 0;
atCR = 1;
break;
default:
if (pos >= BUFLEN-2) fail("Buffer overflow");
buf[pos++] = inChar;
- } /* switch */
- } if (pos > 0) { emit(buf, pos);
- }
- }
- Figure 5.11: Procedure to convert among Dos, Unix, and Macintosh line ends.

<!-- p.95 -->
- Finite State Machines
- LF
- CR
- EOF other e e / emit l / emit d / – w / append w e / emit l / emit d / emit w / append l e / – l / emit d / – w / append
Figure 5.12: Completed finite state machine (Mealy machine) description of line-end conversion procedure, depicted as a state-transition table (bottom). The omitted transition in Figure 5.9 has been added.
With this state abstraction function, we can check conformance between the source code and each transition in the FSM. For example, the transition from state e to state l is interpreted to mean that, if execution is at the head of the loop with pos equal to zero and atCR also zero (corresponding to state e), and the next character encountered is a carriage return, then the program should perform operations corresponding to the emit action and then enter a state in which pos is zero and atCR is 1 (corresponding to state l). It is easy to verify that this transition is implemented correctly. However, if we examine the transition from state l to state w, we will discover that the code does not correspond because the variable atCR is not reset to zero, as it should be. If the program encounters a carriage return, then some text, and then a line feed, the line feed will be discarded — a program fault.
The fault in the conversion program was actually detected by the authors through testing, and not through manual verification of correspondence between each transition and program source code. Making the abstraction function explicit was nonetheless important to understanding the nature of the error and how to repair it.

#### Summary
Models play many of the same roles in software development as in engineering of other kinds of artifacts. Models must be much simpler than the artifacts they describe, but must preserve enough essential detail to be useful in making choices. For models of software execution, this means that a model must abstract away enough detail to represent the potentially infinite set of program execution states by a finite and suitably compact set of model states.
Some models, such as control flow graphs and call graphs, can be extracted from programs. The key trade-off for these extracted models is precision (retaining enough information to be predictive) versus the cost of producing and storing the model. Other models, including many finite state machine models, may be constructed before the program they describe, and serve as a kind of intermediate-level specification of intended behavior. These models can be related to both a higher-level specification of intended behavior and the actual program they are intended to describe.
The relation between finite state models and programs is elaborated in Chapter 6.
Analysis of models, particularly those involving concurrent execution, is described

<!-- p.96 -->
Finite Models further in Chapter 8.

#### Further Reading
Finite state models of computation have been studied at least since the neural models of McColloch and Pitts [MP43], and modern finite state models of programs remain close to those introduced by Mealy [Mea55] and Moore [Moo56]. Lamport [Lam89]
provides the clearest and most accessible introduction the authors know regarding what a finite state machine model "means" and what it means for a program to conform to it. Guttag [Gut77] presents an early explication of the abstraction relation between a model and a program, and why the abstraction function goes from concrete to abstract and not vice versa. Finite state models have been particularly important in development of reasoning and tools for concurrent (multi-threaded, parallel, and distributed)
systems; Pezz`e, Taylor, and Young [PTY95] overview finite models of concurrent programs.

#### Exercises
5.1. We construct large, complex software systems by breaking them into manage-
- able pieces. Likewise, models of software systems may be decomposed into more manageable pieces. Briefly describe how the requirements of model com- pactness, predictiveness, semantic meaningfulness, and sufficient generality ap- ply to approaches for modularizing models of programs. Give examples where possible.
5.2. Models are used in analysis, but construction of models from programs often
- requires some form of analysis. Why bother, then? If one is performing an initial analysis to construct a model to perform a subsequent analysis, why not just merge the initial and subsequent analysis and dispense with defining and constructing the model? For example, if one is analyzing Java code to construct a call graph and class hierarchy that will be used to detect overriding of inherited methods, why not just analyze the source code directly for method overriding?
5.3. Linear code sequence and jump (LCSAJ) makes a distinction between "sequen-
- tial" control flow and other control flow. Control flow graphs, on the other hand, make no distinction between sequential and nonsequential control flow. Consid- ering the criterion of model predictiveness, is there a justification for this distinc- tion?
5.4. What upper bound can you place on the number of basic blocks in a program,
- relative to program size?

<!-- p.97 -->
- Finite State Machines
5.5. A directed graph is a set of nodes and a set of directed edges. A mathematical relation is a set of ordered pairs.
- 1. If we consider a directed graph as a representation of a relation, can we ever have two distinct edges from one node to another?
- 2. Each ordered pair in the relation corresponds to an edge in the graph. Is the set of nodes superfluous? In what case might the set of nodes of a directed graph be different from the set of nodes that appear in the ordered pairs?
5.6. We have described how abstraction can introduce nondeterminism by discarding some of the information needed to determine whether a particular state transition is possible. In addition to introducing spurious transitions, abstraction can introduce states that do not correspond to any possible program execution state
— we say such states are infeasible. Can we still have an abstraction function from concrete states to model states if some of the model states are infeasible?
5.7. Can the number of basic blocks in the control flow graph representation of a program ever be greater than the number of program statements? If so, how? If not, why not?

<!-- p.98 -->
Finite Models
