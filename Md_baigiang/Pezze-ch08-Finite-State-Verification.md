# Pezzè & Young — Software Testing and Analysis: Process, Principles and Techniques — Chương 8: Finite State Verification

> Nguồn: `Software Testing and Analysis - Process, Principles and Techniques.pdf` — trang 135–172 (PDF 564 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.135 -->

### Chapter 8

## Finite State Verification
Finite state verification techniques are intermediate in power and cost between construction of simple control and data flow models, on the one hand, and reasoning with the full strength of symbolic execution and theorem proving on the other. They automatically explore finite but potentially very large representations of program behavior to address important properties. They are particularly useful for checking properties for which testing is inadequate. For example, synchronization faults in multi-threaded programs may trigger failures very rarely, or under conditions that are nearly impossible to re-create in testing, but finite state verification techniques can detect them by exhaustively considering all possible interleavings of concurrent processes. Finite state verification can similarly be used to systematically explore possible instantiations of a data model.

#### Overview
Most important properties of program execution are undecidable in general, but finite state verification can automatically prove some significant properties of a finite model of the infinite execution space. Of course, there is no magic: We must carefully reconcile and balance trade-offs among the generality of the properties to be checked, the class of programs or models that can be checked, computational effort, and human effort to use the techniques.
Symbolic execution and formal reasoning can prove many properties of program behavior, but the power to prove complex properties is obtained at the cost of devising complex conditions and invariants and expending potentially unbounded computational effort. Construction of control and data flow models, on the other hand, can be fully and efficiently automated, but is typically limited to very simple program properties.
Finite state verification borrows techniques from symbolic execution and formal verification, but like control and data flow analysis, applies them to models that abstract the potentially infinite state space of program behavior into finite representations. Finite state verification techniques fall between basic flow analyses and full-blown formal verification in the richness of properties they can address and in the human guidance and computational effort they require.

<!-- p.136 -->
Finite State Verification
- Since even simple properties of programs are undecidable in general, one cannot expect an algorithmic technique to provide precise answers in all cases. Often finite state verification is used to augment or substitute for testing when the optimistic inaccuracy of testing (due to examining only a sample of the program state space) is unacceptable. Techniques are therefore often designed to provide results that are tantamount to formal proofs of program properties. In trade for this assurance, both the programs and properties that can be checked are severely restricted. Restrictions on program constructs typically appear in procedures for deriving a finite state model from a program, generating program code from a design model, or verifying consistency between a program and a separately constructed model.
- Finite state verification techniques include algorithmic checks, but it is misleading to characterize them as completely automated. Human effort and considerable skill are usually required to prepare a finite state model and a suitable specification for the automated analysis step. Very often there is an iterative process in which the first several attempts at verification produce reports of impossible or unimportant faults, which are addressed by repeatedly refining the specification or the model.
- The automated step can be computationally costly, and the computational cost can impact the cost of preparing the model and specification. A considerable amount of manual effort may be expended just in obtaining a model that can be analyzed within available time and memory, and tuning a model or specification to avoid combinatorial explosion is itself a demanding task. The manual task of refining a model and specification to obtain either assurance or useful reports of real faults in design or coding is much less expensive if the analysis step is near-interactive than if it requires several minutes or hours.
- Some analysis techniques perform quite tolerably on small models, but their computational demands grow very rapidly with model size. These may be perfectly acceptable for a simple model of a critical component, such as a protocol whose description does not depend on the size of the system in which it is implemented. In other cases, scalability of the finite state verification technique is likely to be a limiting factor in its useful application.
- Finite state verification techniques vary widely in the balance they strike on issues of generality, precision, automation, computational effort, and scalability. A core idea shared by all is that a question about a program is translated into a simpler question about a finite state model of the program, as illustrated in Figure 8.1. Ultimately, one question about the program (Does it conform to the property we want to check?) is divided into two (Does the model conform to the simpler property we can check? Is it an accurate model of the program?)
- The model may be derived from an actual program, like the control flow and data flow models described in prior chapters, or from some other design artifact (e.g., a program specification). Restrictions on the program may be required to derive a model automatically from a program. It is also possible to derive program code from annotated models.1 If either the model or the program is derived automatically from the other, we may be able to do so in a way that guarantees consistency between the two.
1Note that one may independently derive several different models from one program, but deriving one program from several different models is much more difficult.

<!-- p.137 -->
- Overview public static Table1 getTable1() { if (ref == null) { synchronized(Table1) { if (ref == null){
- No concurrent ref = new Table1();
modifications of ref.initialize();
}
- Table1
}
} return ref;
}...
- Direct check of source/design
- PROPERTY OF INTEREST
PROGRAM or DESIGN
- (impractical or impossible)
- Derive models
- Implication of software or design
- Algorithmic check
- PROPERTY OF THE MODEL
- MODEL of the model for the property (a)
- (x)
- (b)
- (y) never(<d>and <y>)
- (c)
- (d)
- (e)
(f)
- Figure 8.1: The finite state verification framework.

<!-- p.138 -->
Finite State Verification
We may also be able to check consistency automatically even if the derivation is not automatic. Alternatively, the accuracy of the model may be assessed by conformance testing, treating the model as a kind of specification. The combination of finite state verification and conformance testing is often more effective than directly testing for the property of interest, because a discrepancy that is easily discovered in conformance testing may very rarely lead to a run-time violation of the property (e.g., it is much easier to detect that a particular lock is not held during access to a shared data structure than to catch the occasional data race that the lock protects against).
- A property to be checked can be implicit in a finite state verification tool (e.g., a tool specialized just for detecting potential null pointer references), or it may be expressed in a specification formalism that is purposely limited to a class of properties that can be effectively verified using a particular checking technique. Often the real property of interest is not amenable to efficient automated checking, but a simpler and more restrictive property is. That is, the property checked by a finite state verification tool may be sufficient but not necessary for the property of interest. For example, verifying freedom from race conditions on a shared data structure is much more difficult than verifying that some lock is always held by threads accessing that structure; the latter is a sufficient but not necessary condition for the former. This means that we may exclude correct software that we are not able to verify, but we can be sure that the accepted software satisfies the property of interest.

#### State Space Exploration
While some finite state models of program execution can be derived rather directly from syntactic program structure (e.g., control flow graph models of individual procedures), this is not always so. In particular, an adequate finite state machine model of a program or system with multiple threads of control (Java threads, Ada tasks, operating system processes, etc.) must include all the possible ways execution of the individual threads can be interleaved. A global model of the reachable system states and transitions can be systematically explored by tracing all the possible sequences of interactions.
- Let us begin with several simplifying assumptions. We assume that we can determine in advance how many threads of control, or processes make up the system, and that we can obtain a finite state machine model of each. We assume also that we can identify the points at which processes can interact and all the ways that execution of one process may affect another. A state of the whole system model, then, is a tuple representing the state of each individual process model, and a transition in the system model is a transition of one or more of the individual processes, acting individually or in concert.
- From one global system state, several different individual or joint transitions of the component processes may be possible. That is, execution in the global model is nondeterministic. This should be no surprise, as it reflects the real situation in multithreaded software, with execution dependent on uncontrolled factors like the arrival of asynchronous interrupts, process scheduler decisions, and the relative execution speed of different processes. It is these unpredictable and uncontrollable factors that make

<!-- p.139 -->
- State Space Exploration effectively testing programs and systems with multiple threads of control difficult. A test case may run correctly a million times in a test configuration and fail the first time a client uses it.
Given an appropriate model and an execution rule, exploring all the possible states reachable by the system is a completely mechanical process. If "good" states can be easily distinguished from "bad" states, then the whole process of exploring and checking the state space model can be automatic. Even the simplest and most bruteforce state space exploration tools can systematically check many times more states in a minute than a person could in a month.
We illustrate with a simple and somewhat contrived example. In a certain multithreaded module of the Chipmunk on-line purchasing system, there is an in-memory data structure that is initialized by reading configuration tables at system start-up. Initialization of the data structure must appear atomic (the structure should not be accessed while initialization is underway). Moreover, it must be reinitialized on occasion. The structure is kept in memory, rather than read from a database on each use, because it is small, changes rarely, and is accessed very frequently. A Chipmunk programmer has noticed that obtaining a monitor lock for each and every access (which is what a
Java "synchronized" method does) substantially reduces concurrency and slows user response time. The programmer has recently learned of the double-checked locking idiom to avoid unnecessary locking during data structure initialization. Unfortunately, the programmer does not fully comprehend the double-check idiom and its underlying assumptions, and produces the faulty implementation excerpted in Figure 8.2.
The fault in this example is simple: The double-check idiom is applicable only to initialization, not to modification of a structure after initialization.2 However, it is not easy for a person to comprehend all the possible ways that multiple threads could interleave while concurrently executing these methods, and it is surprisingly easy to convince oneself that the faulty implementation avoids race conditions. Moreover, it is extremely difficult to find them with conventional testing. Even under heavy load, the potential race condition in the code of Figure 8.2 very rarely leads to run-time failure and may not appear at all depending on the scheduling policies and resources of a particular Java run-time system.
A potential failure is simple to find by systematically tracing through all the possible interleavings of two threads. We begin by constructing a finite state machine model of each individual thread. For method lookup in Figure 8.2, the state machines in Figure 8.3 describe the actions of an individual thread executing methods lookup and reInit, but we do not know in advance how many distinct threads might be executing concurrently.
Java threading rules ensure that in a system state in which one thread has obtained a monitor lock, the other thread cannot make a transition to obtain the same lock. We can observe that the locking prevents both threads from concurrently calling the initialize method. However, another race condition is possible, between two concurrent threads each executing the lookup method.
2In fact even a correctly implemented double-check pattern can fail in Java due to properties of the Java memory model, as discussed below.

<!-- p.140 -->
Finite State Verification
- /** A singleton class with mis-application of double-check pattern. */ class Table1 { private static Table1 ref = null; // Singleton instance private boolean needsInit = true; // To trigger lazy re-initializatiion private ElementClass [ ] theValues;
private Table1() { } // Initialization is separate
- /** Initialization with double-check pattern. */ public static Table1 getTable1() { if (ref == null) { synchedInitialize(); } return ref;
- } private static synchronized void synchedInitialize() { if (ref == null) {
- Table1 tmp = new Table1(); tmp.initialize();
ref = tmp; }
- }
- /** Trigger re-initialization on next access */ public void reinit() { needsInit = true; }
- /** Initialize or re-initialize. Must appear atomic to lookup. */ initialize() { private synchronized void needsInit = false;
- }
- /** Lookup value, lazily re-init. (WRONG!) */ public int lookup(int i) { if (needsInit) { synchronized(this) { if (needsInit) { this.initialize();
- }
- }
- } return theValues[i].getX() + theValues[i].getY();
- }
- }
- Figure 8.2: Double-check pattern, misapplied to reinitialization.

<!-- p.141 -->
- State Space Exploration
- (x)
- (a) reinit()
lookup()
needsInit=true needsInit==true
- (b)
- (y) obtain lock
- E
- (c) needsInit==true needsInit==false
- (d) modifying needsInit==false needsInit=false
- (e) release lock
- (f) reading
- E
Figure 8.3: Finite state models of individual threads executing the lookup and reInit methods from Figure 8.2. Each state machine may be replicated to represent concurrent threads executing the same method.

<!-- p.142 -->
Finite State Verification
- bool needsInit = true,
- /* Models variable by same name */ locked = false,
- /* To model synchronized block */ modifying = false; /* To test for race condition */ proctype Lookup(int id ) { if :: (needsInit) ->
- /* "synchonized(this) {" */ atomic { ! locked
- -> locked = true; }; if
- :: (needsInit) ->
- /* Body of "intialize()" modeled here */ assert (! modifying); /* Test for write/write race */ modifying = true;
- /* The actual modification happens here */ modifying = false ;
needsInit = false;
- :: (! needsInit) -> skip;
fi;
- /* "}" (end synchronized block) */ locked = false ;
fi;
- /* Return a value from lookup() */ assert
- (! modifying); /* Test for read/write race */
- } proctype reInit() { needsInit = true;
- } init { run reInit();
run Lookup(1);
run Lookup(2);
- }
- Figure 8.4: Promela finite state model of faulty double-check implementation.

<!-- p.143 -->
- State Space Exploration
Depth=
- 10 States=
- 51 Transitions=
- 92 Memory= 2.302 pan: assertion violated
- !(modifying) (at depth 17)
pan: wrote pan_in.trail (Spin Version 4.2.5 -- 2 April 2005)
- 0.16 real
- 0.00 user
- 0.03 sys
Figure 8.5: Excerpts of Spin verification tool transcript. Spin has performed a depthfirst search of possible executions of the model, exploring 10 states and 51 state transitions in 0.16 seconds before finding a sequence of 17 transitions from the initial state of the model to a state in which one of the assertions in the model evaluates to False.
Tracing possible executions by hand — "desk checking" multi-threaded execution
— is capable in principle of finding the race condition between two concurrent threads executing the lookup method, but it is at best tedious and in general completely impractical. Fortunately, it can be automated, and many state space analysis tools can explore millions of states in a short time. For example, a model of the faulty code from
Figure 8.2 was coded in the Promela modeling language and submitted to the Spin verification tool. In a few seconds, Spin systematically explored the state space and reported a race condition, as shown in Figure 8.5.
A few seconds of automated analysis to find a critical fault that can elude extensive testing seems a very attractive option. Indeed, finite state verification should be a key component of strategies for eliminating faults in multi-threaded and distributed programs, as well as some kinds of security problems (which are similarly resistant to systematic sampling in conventional program testing) and some other domains. On the other hand, we have so far glossed over several limitations and problems of state space exploration, each of which also appears in other forms of finite state verification. We will consider two fundamental and related issues in the following sections: the size of the state space to be explored, and the challenge of obtaining a model that is sufficiently precise without making the state space explosion worse.

<!-- p.144 -->
Finite State Verification

#### The Promela Modeling Language
The Promela language for finite state models of communicating processes, which is interpreted by the verification tool Spin, is described in a book and on-line references (see Further Reading at the end of this chapter). Here we present a very brief and partial introduction to aid in reading the example code of Figure 8.4.
A Promela program describes a set of processes, roughly analogous to threads in
Java. A single process type (proctype) can be instantiated more than once with run statements to create multiple instances of a process, much as thread objects can be created from a class in a Java program. A Promela model consists of some global data type and variable declarations, followed by some process type declarations, and finally a "main" process init.
Many lexical conventions of Promela are borrowed from the C language, and should be familiar to C and Java programmers. Comments are enclosed in /* and */, syntactic nesting is indicated by braces { and }, and assignment is indicated by a single = while an equality comparison is indicated by ==. As in C, nonzero values are interpreted as
True and zero is Boolean False.
Promela borrows syntax and semantics for "guarded commands" from Communicating Sequential Processes (CSP), a formal notation for describing communicating processes. A guarded command in Promela is written expression -> statements and means that the statements can be executed only when the guarding expression is true.
If the expression evaluates to zero or is otherwise disabled, execution of the guarded statement is blocked. Thus, the statement
- atomic { ! locked -> locked = true; } in Figure 8.4 can be used to represent acquiring a monitor lock, because execution blocks at this point until locked has the value False. The guard is enclosed in an atomic block to prevent another process taking the lock between evaluation of the guard condition and execution of the statement.
The concept of enabling or blocking in guarded commands is used in conditional and looping constructs. Alternatives in an if... ficonstruct, marked syntactically with ::, begin with guarded commands. If none of the alternatives is enabled (all of the guards evaluate to False), then the whole if construct blocks. If more than one of the guarded alternatives is enabled, the if construct does not necessarily choose the first among them, as a programmer might expect from analogous if... else if...constructs in conventional programming languages. Any of the enabled alternatives can be nondeterministically chosen for execution; in fact the Spin tool will consider the possible consequences of each choice. The do... od construct similarly chooses nondeterministically among enabled alternatives, but repeats until a break or goto is evaluated in one of the guarded commands.
The simplest way to check properties of a Promela model is with assertions, like the two assert statements in Figure 8.4. Spin searches for any possible execution sequence in which an assertion can be violated. Sequencing properties can also be specified in the form of temporal logic formulas, or encoded as state machines.

<!-- p.145 -->
- State Space Exploration preparing trail, please wait...done
Starting :init: with pid 0 spin: warning, "pan_in", proctype Lookup,
- 'int id' variable is never used
Starting reInit with pid 1
1: proc
- 0 (:init:) line
- 33 "pan_in" (state 1) [(run reInit())]
Starting Lookup with pid 2
2: proc
- 0 (:init:) line
- 34 "pan_in" (state 2) [(run Lookup(1))]
Starting Lookup with pid 3
3: proc
- 0 (:init:) line
- 35 "pan_in" (state 3) [(run Lookup(2))]
4: proc
- 3 (Lookup) line
- 7 "pan_in" (state 1) [(needsInit)]
5: proc
- 3 (Lookup) line
- 9 "pan_in" (state 2) [(!(locked))]
- <merge 0 now @3>
5: proc
- 3 (Lookup) line
- 9 "pan_in" (state 3) [locked = 1]
6: proc
- 3 (Lookup) line
- 11 "pan_in" (state 5) [(needsInit)]
7: proc
- 3 (Lookup) line
- 13 "pan_in" (state 6) [assert(!(modifying))]
8: proc
- 3 (Lookup) line
- 14 "pan_in" (state 7) [modifying = 1]
9: proc
- 3 (Lookup) line
- 16 "pan_in" (state 8) [modifying = 0]
10: proc
- 3 (Lookup) line
- 17 "pan_in" (state 9) [needsInit = 0]
11: proc
- 3 (Lookup) line
- 22 "pan_in" (state 14) [locked = 0]
12: proc
- 1 (reInit) line
- 29 "pan_in" (state 1) [needsInit = 1]
13: proc
- 2 (Lookup) line
- 7 "pan_in" (state 1) [(needsInit)]
14: proc
- 2 (Lookup) line
- 9 "pan_in" (state 2) [(!(locked))]
- <merge 0 now @3>
14: proc
- 2 (Lookup) line
- 9 "pan_in" (state 3) [locked = 1]
15: proc
- 2 (Lookup) line
- 11 "pan_in" (state 5) [(needsInit)]
16: proc
- 2 (Lookup) line
- 13 "pan_in" (state 6) [assert(!(modifying))]
17: proc
- 2 (Lookup) line
- 14 "pan_in" (state 7) [modifying = 1]
spin: trail ends after 17 steps
#processes: 4
17: proc
- 3 (Lookup) line
- 25 "pan_in" (state 17)
17: proc
- 2 (Lookup) line
- 16 "pan_in" (state 8)
17: proc
- 1 (reInit) line
- 30 "pan_in" (state 2)
17: proc
- 0 (:init:) line
- 36 "pan_in" (state 4)
4 processes created
Exit-Status 0
Figure 8.6: A Spin guided simulation trace describes each of the 17 steps from the initial model state to the state in which the assertion !(modifying) is violated. For example, in step 8, one of the two processes (threads) simulating execution of the Lookup method sets the global variable modifying to True, represented as the integer value 1.
A graphical representation of this trace is presented in Figure 8.7.

<!-- p.146 -->
Finite State Verification
- proc 3 (lookup) proc 1 (reinit)
proc 2 (lookup)
public init lookup(int i)
(a)
- if (needsInit) { (b)
- synchronized(this) { (c)
- if (needsInit) { (d)
- this.initialize();
(e)
- }
- }
- } public void reinit()
- (x)
- { needsInit = true; }
- (y) public init lookup(int i)
- (a) if (needsInit) {
- (b)
- … synchronized(this) { return
- (c) if (needsInit) { theValues[i].getX()
(f)
- (d)
- Read/write this.initialize();
- + theValues[i].getY();
- Race condition
- }
- States (f) and (d)
- Legend
- Process number and name proc # (procname)
from Spin trace output
- {
- Code from original Java
- (a) program
- }
- State identifier from FSM model
Figure 8.7: A graphical interpretation of Spin guided simulation output (Figure 8.6) in terms of Java source code (Figure 8.2) and state machines (Figure 8.3).

<!-- p.147 -->
- State Space Exploration

#### Safety and Liveness Properties
- Properties of concurrent systems can be divided into simple safety properties, se- quencing safety properties, and liveness properties.
- Simple safety properties divide states of the system into "good" (satisfying the prop- erty) and "bad" (violating the property). They are easiest to specify, and least expensive to check, because we can simply provide a predicate to be evaluated at each state. Of- ten simple safety properties relate the local state of one process to local states of other processes. For example, the assertion assert(! modifying) in the Promela code of Fig- ure 8.4 states a mutual exclusion property between two instances of the lookup process.
- When simple safety properties are expressed in temporal logic, they have the form □p, where p is a simple predicate with no temporal modalities.
- Safety properties about sequences of events are similar, but treat the history of events preceding a state as an attribute of that state. For example, an assertion that two operations a and b strictly alternate is a safety property about the history of those events; a "bad" state is one in which a or b is about to be performed out of order.
- Sequencing properties can be specified in temporal logic, but do not require it: They are always equivalent to simple safety properties embedded in an "observer" process.
- Checking a sequencing property adds the same degree of complexity to the verification process as adding an explicit observer process, whether there is a real observer (which is straightforward to encode for some kinds of model, and nearly impossible for others)
or whether the observer is implicit in the checking algorithm (as it would be using a temporal logic predicate with the Spin tool).
- True liveness properties, sometimes called "eventuality" properties, are those that can only be violated by an infinite length execution. For example, if we assert that p must eventually be true (♦p), the assertion is violated only by an execution that runs forever with p continuously false. Liveness properties are useful primarily as a way of abstracting over sequences of unknown length. For example, fairness properties are an important class of liveness properties. When we say, for example, that a mutual exclusion protocol must be fair, we do not generally mean that all processes have an equal chance to obtain a resource; we merely assert that no process can be starved forever. Liveness properties (including fairness properties) must generally be stated in temporal logic, or encoded directly in a B¨uchi automaton that appears similar to a deterministic finite state acceptor but has different rules for acceptance. A finite state verification tool finds violations of liveness properties by searching for execution loops in which the predicate that should eventually be true remains false; this adds considerably to the computational cost of verification.
- A common mnemonic for safety and liveness is that safety properties say "nothing bad happens," while liveness properties say "something good eventually happens."
- Properties involving real time (e.g., "the stop signal is sent within 5 seconds of re- ceiving the damage signal") are technically safety properties in which the "bad thing"
is expiration of a timer. However, naive models involving time are so expensive that it is seldom practical to simply add a clock to a model and use simple safety proper- ties. Usually it is best to keep reasoning about time separate from verifying untimed properties with finite state verification.

<!-- p.148 -->
Finite State Verification

#### The State Space Explosion Problem
The finite state model of faulty code described in the previous section is very simple:
two processes concurrently executing the lookup method, another executing the trivial reInit method, and an even more trivial administrative process to start them. While it is quite tedious to trace out all the potential interleavings of these processes by hand,3 an automated verification tool can do so almost instantaneously.
- Unfortunately, larger and more complex models may cause the same tools to grind for hours or days without producing a result, typically ending by exhausting all available memory. The number of states in a concurrent system with P processes, each with K individual states, is at most the number of possible P-tuples of K values, that is,
KP. Synchronization and other dependencies among processes will limit the number of reachable states to a somewhat smaller number. Nonetheless, the number of reachable states does typically grow exponentially with the number of processes.
- Figure 8.8 and the sidebar on page 127 illustrate state space explosion with the classical dining philosophers problem. This exponential blow-up in the number of reachable states is not just an artifact of a naive modeling methodology. It has been proved, in a variety of models of concurrent execution, that decision procedures even for very simple properties like freedom from deadlock or race conditions is PSPACEcomplete. This means that in the worst case, exponential complexity is almost certainly unavoidable in any procedure that can answer the kinds of questions we use state space exploration to answer.
- The known complexity results strongly imply that, in the worst case, no finite state verification technique can be practical. Worst case complexity results, however, say nothing about the performance of verification techniques on typical problems. Experience with a variety of automated techniques tells us a fair amount about what to expect:
Many techniques work very well when applied on well-designed models, within a limited domain, but no single finite state verification technique gives satisfactory results on all problems. Moreover, crafting a model that accurately and succinctly captures the essential structure of a system, and that can be analyzed with reasonable performance by a given verification tool, requires creativity and insight as well as understanding of the verification approach used by that tool.
3It is a useful exercise to try this, because even though the number of reachable states is quite small, it is remarkably difficult to enumerate them by hand without making mistakes. Programmers who attempt to devise clever protocols for concurrent operation face the same difficulty, and if they do not use some kind of automated formal verification, it is not an exaggeration to say they almost never get it right.

<!-- p.149 -->
- The State Space Explosion Problem

#### An Illustration of State Space Explosion
- Consider the classic dining philosophers problem, in which an equal number of philosophers and forks are arranged around a table. A philosopher must lift both ad- jacent forks before eating. A Promela model of the dining philosophers problem is shown in Figure 8.8. With 5 philosophers and 5 forks, Spin finds the potential dead- lock in less than a second of search, exploring only 145 unique states of the system.
- With 10 philosophers and 10 forks, Spin with default settings begins to cut off the search at a depth of 9999 execution steps, but still finds the deadlock at a depth of
- 9995 steps, generating 18,313 unique states while executing a depth-first search. With
- 15 philosophers and 15 forks, Spin explores 148,897 states before finding a deadlock, and again the error trace it creates is too long to be useful in diagnosis. Spin can be instructed to use a breadth-first search or iterate to find a shorter error trace, but these options cause it to generate over half a million unique states and exhaust its default allocation of memory. A version of the model with 10 forks and only 9 philosophers generates 404,796 unique states with the default settings, with an inconclusive result since it finds no errors but terminates the search at depth 9999 (after 195 minutes on the same computer that analyzed the first example in a few seconds). One can increase the allocation of memory and wait longer for a result, but from the rate of growth it is evident that an approach of buying bigger and faster machines will not scale to a much larger model.
- Fortunately, the deadlock produced by a system of just three philosophers is a per- fectly good representation of the potential deadlock in a system of 10 or 15 or 100 philosopher processes. State space enumeration is most effective when the essential structure of a system can be represented by a much smaller model.

<!-- p.150 -->
Finite State Verification
- mtype = {
- Up, Down, /* Fork operations
- */
- Thinking, Hungry, Eating /* What philosophers do */ } proctype fork(chan opChannel) { do
- :: opChannel?Up;
- /* First I can be lifted ...
- */ opChannel?Down; /* Then I can be set down ...
- */ od;
- /* Then lifted again, and so on */
- } proctype philosopher(chan leftFork, rightFork) { myState = Thinking;
show mtype do
- :: myState = Hungry;
leftFork!Up;
rightFork!Up;
myState = Eating;
rightFork!Down;
leftFork!Down;
myState = Thinking;
od;
- }
- #define NumSeats 10 chan forkInterface[NumSeats] = [0] of {mtype} ;
init { int i = 0;
do :: i < NumSeats -> run fork( forkInterface[i] );
i = i+1;
- :: i >= NumSeats -> break; od;
i = 0;
do :: i < NumSeats
- -> run philosopher( forkInterface[i], forkInterface[ (i+1)%NumSeats ]);
i = i+1;
- :: i >= NumSeats-1
- -> break; od;
- }
Figure 8.8: The classic dining philosophers problem in Promela. The number of unique states explored before finding the potential deadlock (with default settings) grows from
145 with 5 philosophers, to 18,313 with 10 philosophers, to 148,897 with 15 philosophers.

<!-- p.151 -->
- The Model Correspondence Problem

#### The Model Correspondence Problem
In the simple examples above, we have written Promela models by hand to verify concurrent execution in Java programs. One may ask how we can be sure that the Promela models accurately represent the possible behaviors of the Java programs, particularly if there are conceptual errors in the design of the Java programs. This is a serious problem, and it has no fully satisfactory solution.
We could verify correspondence between a finite state model and a program in one of three ways. First, we could automatically extract a model from the program source code (or compiled code, e.g., Java byte code), using procedures that we have verified once and for all. Second, we could turn the derivation relation around, producing program source code automatically from a model, treating the model as a kind of design document. The third option is to apply some combination of static analysis and testing to verify correspondence between model and program.
Automatically extracting models from programs is an attractive option, with the important advantage that the correctness of the extraction tool can be verified once and for all. In this approach, sophisticated and expensive verification can be justified and carried out by tool developers who are much more expert in finite state verification than users of the tool. The previous section strongly hints at the chief obstacle to model extraction: A model that blindly mirrors all details of program execution is likely to suffer from a much worse state space explosion than a model that has been carefully crafted to capture just the relevant essence of synchronization structure. A model that omits some crucial detail, on the other hand, can produce so many "false alarm" reports (failures that are possible in the model but not in the program) that the results are useless. The challenge for automatic model extraction, then, is to capture just enough of the relevant detail to be accurate, while abstracting enough to keep state space explosion under control.
Some abstraction of program details can be completely automated. For example, dependence analysis can be used to identify portions of the program that are irrelevant to checking a particular property. For this reason, it is often worthwhile to extract different models from the same program, to check different properties of interest. Where the required level of detail cannot be determined a priori by program analysis, sometimes a coarse initial model can be iteratively refined until either a verification or a counter-example is achieved. This is discussed further in Section 8.7.
Human cleverness in model design and automated support for model extraction are not mutually exclusive. For example, an important tactic in building finite state models is abstracting data values. It would be far too expensive to represent all the possible states of a queue of integers, for instance, but one might be able to capture enough information in the predicate isEmpty(Q). Sometimes a choice of predicates is strongly suggested by control structure of the program, and may even be found automatically by a model extraction tool. In other cases the user may be able to provide much better predicates to guide automated model extraction.
One can also reverse the model extraction process, starting with a finite state model and generating program code. Usually what can be generated is not the whole application, but it may be a component or skeleton in which the relevant behavior is localized. Essentially, this is equivalent to requiring the developer to manually distinguish

<!-- p.152 -->
Finite State Verification the finite state model from other aspects of the application, but it can be much easier to specify how the finite state model is combined with other application details than to specify how the finite state model is extracted from the completed application. Program generation from (verifiable) finite state models, like program generation in general, is most applicable within constrained or well-understood application domains.
- If a model is automatically extracted, or a program is automatically generated from a model, then correspondence between model and program can be verified once and for all by verifying the method of derivation. If, however, the derivation method is at least partly manual, then it will be necessary to gain confidence in their consistency by some other approach. Static program analysis can be helpful, but in the worst case a static analysis that verifies consistency between a model and a program can be as complex as a static analysis for extracting a model. More typically, conformance is verified by testing.
- The details of an approach to conformance testing depend primarily on the form of the model and on what can be observed from program execution. A typical scenario is that the program model is equivalent to a deterministic finite state machine (FSM), and the only relevant observable aspect of program execution is a set of events (e.g., system calls or instrumented points) that correspond to event labels in the FSM model. A single execution is then consistent with the model if the observed sequence of execution events corresponds to a sequence of state transitions in a traversal of the model. The basic approach can be extended in several ways, for example, by testing against each of several communicating state machines separately or in parallel, by checking portions of program state against model state, or by considering multiple possible traversals in parallel if the model is inherently nondeterministic or the correspondence between observed program events and model state transitions is ambiguous. There is a welldeveloped body of testing techniques based on state machine models, some of which are discussed further in Chapter 14.
- One may ask what advantage finite state verification has over simply testing the program for the property of interest, if we must still resort to conformance testing to verify the accuracy of a model. For example, if we are using finite state verification to show absence of race conditions, and then testing the program for conformance to the verified model, why not simply use testing to check for race conditions directly in the program?
- In fact, the combination of finite state verification with testing can be both less expensive and more effective than testing alone. Consider again our simple example of misapplication of the double-check pattern in Figure 8.2. Tens of thousands of test executions can fail to reveal the race condition in this code, depending on the way threads are scheduled on a particular hardware platform and Java virtual machine implementation. Testing for a discrepancy between model and program, on the other hand, is fairly straightforward because the model of each individual state machine can be checked independently (in fact all but one are trivial). The complexity that stymies testing comes from nondeterministic interleaving of their execution, but this interleaving is completely irrelevant to conformance testing.

<!-- p.153 -->
- Granularity of Modeling
- /** Trivial race between two increments. A version of this program
- * appears in many books on concurrency or operating systems; it is
- * the "hello world" of race conditions.
- */ implements Runnable { class Unsafe static int i = 1;
- /* Before increments, value is 1. And after? */
- /** Each thread increments i by 1 */ public void run() { i = i + 1;
- }
- /** Two threads interleave their updates */ public static void main(String[] argv) {
- Unsafe unsafe = new Unsafe();
- Thread racerP = new Thread(unsafe); racerP.start();
- Thread racerQ = new Thread(unsafe); racerQ.start();
- /* Wait for both to finish */ try { racerP.join(); racerQ.join();
- } catch (InterruptedException e) {
- System.err.println("Unexpected interruption");
- }
- /* What values could i possibly have? */
- System.out.println("i: " + i);
- }
- }
Figure 8.9: A simple data race in Java. The possible ending values of i depend on how the statement i = i+1 in one thread is interleaved with the same sequence in the other thread.

#### Granularity of Modeling
Showing that each thread or process in a program performs actions in an order consistent with its FSM model, and that the effect of each sequence of actions is modeled correctly, is not quite enough. We also need to consider the granularity of those actions
— the points at which actions from one thread can be interrupted by actions of another.
Consider the trivial program of Figure 8.9. The race condition is apparent: Both threads RacerP and RacerQ increment shared variable i. The possible ending values

<!-- p.154 -->
Finite State Verification
- (a)
- (w)
- (a)
- (w) t=i;
u=i;
- (b)
- (x) i = i+1 i = i+1 t=t+1;
u=u+1;
- (c)
- (y) i=t;
i=u;
- (d)
- (z)
- (d)
- (z)
- E
- E
- E
- E
Figure 8.10: Coarse and fine-grain models of the same program from Figure 8.9. In the coarse-grain model, i will be increased by 2, but other outcomes are possible in the finer grain model in which the shared variable i is loaded into temporary variable or register, updated locally, and then stored.
of i depend on whether i=i+1 is an atomic (indivisible) action, or a sequence of smaller operations. The coarse-grain FSM of Figure 8.10 treats each statement as an atomic action, while the fine-grain FSM in the same figure breaks the increment operation into separate load, add, and store steps. Only the finer grain FSM can reveal the "lost update" problem illustrated in Figure 8.11.
- Even representing each memory access as an individual action is not always sufficient. Programming language definitions usually allow compilers to perform some rearrangements in the order of instructions. What appears to be a simple store of a value into a memory cell may be compiled into a store into a local register, with the actual store to memory appearing later (or not at all, if the value is replaced first).
Two loads or stores to different memory locations may also be reordered for reasons of efficiency. Moreover, when a machine instruction to store a value into memory is executed by a parallel or distributed computer, the value may initially be placed in the cache memory of a local processor, and only later written into a memory area accessed by other processors. These reorderings are not under programmer control, nor are they directly visible, but they can lead to subtle and unpredictable failures in multi-threaded programs.
- As an example, consider once again the flawed program of Figure 8.2. Suppose we corrected it to use the double-check idiom only for lazy initialization and not for updates of the data structure. It would still be wrong, and unfortunately it is unlikely

<!-- p.155 -->
- Granularity of Modeling
- RacerP
- RacerQ (a)
- t = i;
(b)
- t = t+1;
- (w) u = i;
- (x) u = u+1;
- (y) i = u;
(c)
- i = t;
- (z)
(d)
Legend
- Thread name from Java racerP code and FSM model
- (a)
- Fine-grain model of i=t operations from Java code
State identifier from FSM model (fine grain)
Figure 8.11: The lost update problem, in which only one of the two increments affects the final value of i. The illustrated sequence of operations from the program of Figure 8.9 can be found using the finer grain model of Figure 8.10, but is not revealed by the coarser grain model.

<!-- p.156 -->
Finite State Verification we would discover the flaw through finite state verification. Our model in Promela assumes that memory accesses occur in the order given in the Java program, but Java does not guarantee that they will be executed in that order. In particular, while the programmer may assume that initialization invoked in line 18 of the Java program is completed before field ref is set in line 19, Java makes no such guarantee.
- Breaking sequences of operations into finer pieces exacerbates the state explosion problem, but as we have seen, making a model too coarse risks failure to detect some possible errors. Moreover, conformance testing may not be much help in determining whether a model depends on unjustified assumptions of atomicity. Interruptions in a sequence of program operations that are mistakenly modeled as an atomic action may not only be extremely rare and dependent on uncontrolled features of the execution environment, such as system load or the activity of connected devices, but may also depend on details of a particular language compiler.
- Conformance testing is not generally effective in detecting that a finite state model of a program relies on unwarranted assumptions of atomicity and ordering of memory accesses, particularly when those assumptions may be satisfied by one compiler or machine (say, in the test environment) and not by another (as in the field). Tools for extracting models, or for generating code from models, have a potential advantage in that they can be constructed to assume no more than is actually guaranteed by the programming language.
- Many state space analysis tools will attempt to dynamically determine when a sequence of operations in one process can be treated as if it were atomic without affecting the results of analysis. For example, the Spin verification tool uses a technique called partial order reduction to recognize when the next event from one process can be freely reordered with the next event from another, so only one of the orders need be checked.
Many finite state verification tools provide analogous facilities, and though they cannot completely compensate for the complexity of a model that is more fine-grained than necessary, they reduce the penalty imposed on the cautious model-builder.

#### Intensional Models
The computational cost of enumerating reachable states, particularly the storage required to recognize states that have already been explored, is often a limiting factor in applying finite state verification tools. Sometimes (but not always) this expense can be significantly reduced by using intensional (symbolic) representations that describe sets of reachable states without enumerating each one individually.
- The idea of symbolic or intensional representations can be illustrated with sets of integers. Consider the set
- {2,4,6,8,10,12,14,16,18}
The extensional representation, given above, lists the elements of the set. The same set can be represented intensionally as
- {x ∈N | x mod 2 = 0 ∧0 < x < 20}

<!-- p.157 -->
- Intensional Models
The predicate x mod 2 = 0 ∧0 < x < 20, which is true for elements included in the set and false for excluded elements, is called a characteristic function. The length of the representation of the characteristic function does not necessarily grow with the size of the set it describes. For example, the set
- {x ∈N | x mod 2 = 0 ∧0 < x < 80} contains four times as many elements as the one above, and yet the length of the representation is the same.
It could be advantageous to use similarly compact representations for sets of reachable states and transitions among them. For example, ordered binary decision diagrams (OBDDs) are a representation of Boolean functions that can be used to describe the characteristic function of a transition relation. Transitions in the model state space are pairs of states (the state before and the state after executing the transition), and the
Boolean function represented by the OBDD takes a pair of state descriptions and returns True exactly if there is a transition between such a pair of states. The OBDD is built by an iterative procedure that corresponds to a breadth-first expansion of the state space (i.e., creating a representation of the whole set of states reachable in k +1 steps from the set of states reachable in k steps). If the OBDD representation does not grow too large to be manipulated in memory, it stabilizes when all the transitions that can occur in the next step are already represented in the OBDD form.
Finding a compact intensional representation of the model state space is not, by itself, enough. In addition we must have an algorithm for determining whether that set satisfies the property we are checking. For example, an OBDD can be used to represent not only the transition relation of a set of communicating state machines, but also a class of temporal logic specification formulas. The OBDD representations of model and specification can be combined to produce a representation of just the set of transitions leading to a violation of the specification. If that set is empty, the property has been verified. This approach is known as symbolic model checking, and has been spectacularly successful in dealing with some models of concurrent system (primarily for hardware, but sometimes also for software).
Encoding transition relations as OBDDs can be divided into two parts: representing transition relations as Boolean functions, and representing Boolean functions as
OBDDs. Representing Boolean functions as OBDDs is straightforward, as illustrated in Figure 8.12. Essentially the BDD is a decision tree that has been transformed into an acyclic graph by merging nodes leading to identical subtrees. The merging is made efficient by ordering the decisions in the same way on all paths from the root of the decision tree to the leaves, which represent outcomes. Constructing the representation of transition relations as Boolean functions, on the other hand, can be quite involved.
Figure 8.13 illustrates some of the basic ideas.
In the worst case, intensional representations are no more compact than listing the elements of a set. In fact, information theory tells us that if we have a large set S of states, a representation capable of distinguishing each subset of S (all elements of 2S)
cannot be more compact on average than the representation that simply lists elements of the chosen subset. When intensional representations work well, it is because we do not produce arbitrary sets of reachable states; rather, there is a good deal of structure and regularity in the state space, and that regularity is exploited in symbolic representations.

<!-- p.158 -->
Finite State Verification
- a
- F
- T b
- F
- T c
- F
- T
- F
- T
Figure 8.12: Ordered binary decision diagram (OBDD) encoding of the Boolean proposition a ⇒b ∧c, which is equivalent to ¬a ∨(b ∧c). The formula and OBDD structure can be thought of as a function from the Boolean values of a, b, and c to a single Boolean value True or False.

<!-- p.159 -->
- Intensional Models
- (C)
(A)
- b (x0=1) x0 s0 (00)
- T b (x0=1)
x1 x1 s1 (01)
x2 x2 b (x0=1)
x3 x3 x3 s2 (10)
(B)
- x4 x4 x0
- x1x2 x3x4
- F
- T from state to state sym
Figure 8.13: Ordered binary decision diagram (OBDD) representation of a transition relation, in three steps. In part (A), each state and symbol in the state machine is assigned a Boolean label. For example, state s0 is labeled 00. In part (B), transitions are encoded as tuples ⟨sym,from,to⟩indicating a transition from state from to state to on input symbol sym. In part (C), the transition tuples correspond to paths leading to the True leaf of the OBDD, while all other paths lead to False. The OBDD represents a characteristic function that takes valuations of x0 ...x4 and returns True only if it corresponds to a state transition.

<!-- p.160 -->
Finite State Verification
- A good rule of thumb is that finite state verification tools that use intensional representations (typically called symbolic model checkers) are more effective, the more regularity is captured in the model, while an explicit model checker (like Spin) is apt to be at least as effective where little regularity can be captured, or where the kinds of regularity that can be captured can also be exploited in explicit state space exploration (e.g., the partial order reductions used by Spin). Unfortunately, this advice is rather vague, because we do not know a precise way to describe or measure the kinds of regularity that affect verification tool performance.
- Whether a finite state verification tool performs explicit state enumeration or manipulates an intensional representation can be partly hidden from the tool user, and it is possible for a single tool "front end" for building or extracting models to be connected to multiple "back end" verification engines.

#### Model Refinement
Because construction of finite state models requires a delicate balance between precision and efficiency, often the first model we construct will be unsatisfactory — either the verification tool will produce reports of potential failures that are obviously impossible, or it will exhaust resources before producing any result at all. Minor differences in the model can have large effects on tractability of the verification procedure, so in practice finite state verification is often an iterative process of constructing a model, attempting verification, and then either abstracting the model further (if the verification exhausts computational resources or the user's patience before obtaining a conclusive result) or making the model more precise to eliminate spurious results (i.e., a report of a potential error that cannot actually occur).
- An iterative process of model refinement can be at least partly automated. We begin with a very coarse model that can be efficiently constructed and analyzed, and then we add detail specifically aimed at ruling out spurious error reports. There are two main approaches: adding detail directly to the model, or adding premises to the property to be checked.
- Initially, we try to verify that a very coarse model M1 satisfies property P:
- M1 |= P
- However, M is only an approximation of the real system, and we find that the verification finds a violation of P because of some execution sequences that are possible in
M1 but not in the real system. In the first approach, we examine the counter-example (an execution trace of M1 that violates P but is impossible in the real system) and create a new model M2 that is more precise in a way that will eliminate that particular execution trace (and many similar traces). We attempt verification again with the refined model:
- M2 |= P
- If verification fails again, we repeat the process to obtain a new model M3, and so on, until verification succeeds with some "good enough" model Mk or we obtain a counter-example that corresponds to an execution of the actual program.

<!-- p.161 -->
- Model Refinement
One kind of model that can be iteratively refined in this way is Boolean programs. The initial Boolean program model of an (ordinary) program omits all variables; branches (if, while, etc.) refer to a dummy Boolean variable whose value is unknown. Boolean programs are refined by adding variables, with assignments and tests
— but only Boolean variables. For instance, if a counter-example produced by trying to verify a property of a pump controller shows that the waterLevel variable cannot be ignored, a Boolean program might be refined by adding a Boolean variable corresponding to a predicate in which waterLevel is tested (say, waterLevel < highLimit), rather than adding the variable waterLevel itself. For some kinds of interprocedural control flow analysis, it is possible to completely automate the step of choosing additional Boolean variables to refine Mi into Mi+1 and eliminate some spurious executions.
In the second approach, M remains fixed,4 but premises that constrain executions to be checked are added to the property P. When bogus behaviors of M violate P, we add a constraint C1 to rule them out and try the modified verification problem:
- M |= C1 ⇒P
If the modified verification problem fails because of additional bogus behaviors, we try again with new constraints C2:
- M |= (C1 ∧C2) ⇒P so on until verification either succeeds or produces a valid counter-example.
The FLAVERS finite state verification tool is an example of the second approach, adding constraints to refine a model of concurrent execution. A FLAVERS model approximates concurrent execution with a pairwise "may immediately precede" (MIP)
relation among operations in different threads. Because MIP relates only pairs of individual process states, rather than k-tuples for a model with k processes, its size is only quadratic in the size of the state machine model, rather than exponential in the number of processes. Moreover, a reasonably good approximation of the MIP relation can be obtained in cubic time.5
If one thinks of each MIP edge in the program model as representing possible interruption of one thread and continuation of another, it is apparent that paths combining transitions within individual processes and MIP transitions between processes can represent all paths through the global state space. Many additional paths, which would not appear in a more precise global model of possible executions, are also represented.
The overapproximation leads to spurious error reports involving impossible execution paths.
Additional spurious error reports result from eliding details of data variables. In the Boolean programs approach to model refinement, we would refine the model by
4In practice the model M may be augmented slightly to facilitate observing significant events in the constraint, but the augmentation does not restrict or change the possible behaviors of the model M.
5Published algorithms for computing the "may immediately precede" relation, or the closely related "may happen in parallel" (MHP) relation, range from O(n3) to O(n6) where n is the sum of the sizes of the individual state machine models or control flow graphs. They differ depending on the thread interactions under consideration (e.g., a MIP calculation for Ada tasks would use diffferent constraints than a MIP calculation for Java threads) as well as algorithmic approach.

<!-- p.162 -->
Finite State Verification expanding the finite state representation of the process. With FLAVERS, in contrast, information about the variable value is represented in a separate constraint state machine, which may be provided by the user or extracted automatically from the program to be verified. Only violations of property P that satisfy all the constraints Ci are reported.
The same approach of adding constraints is used to eliminate spurious error reports resulting from the MIP overestimation of possible concurrency.

#### Data Model Verification with Relational Algebra
Many information systems have relatively simple logic and algorithms, with much of their complexity in the structure of the data they maintain. A data model is a key design description for such systems. It is typically described, for example, in the class and object diagrams of a Unified Modeling Language (UML) design document, possibly augmented by assertions in the Object Constraint Language (OCL). The finite state verification techniques we have described are suited to reasoning about complex or subtle program logic, but are quite limited in dealing with complex data. Fortunately, suitable finite state verification techniques can also be devised for reasoning about data models.
- The data model consists of sets of data and relations among them. Often a data model describes many individual relations and constraints; the challenge is in knowing whether all of the individual constraints are consistent, and whether together they ensure the desired properties of the system as a whole. Constructing and testing a portion or partial version of the system may provide some increased confidence in the realizability of the system, but even with incremental development it can happen that a fundamental problem in the data model is discovered only after a great deal of development effort has been invested in the flawed model. Reasoning about the model itself is a more timely and cost-effective way to find and correct these flaws.
- Let us consider, for example, a simple Web site with a data model described as sets and relations as follows:
- A set of pages, divided among restricted, unrestricted, and maintenance pages.
- Unrestricted pages are freely accessible, while restricted pages are accessible only to registered users, and pages in maintenance are currently inaccessible to both sets of users.
- A set of users, classified as administrator, registered, and unregistered users.
- A set of links relations among pages. Different relations describe different kinds of links. Private links lead to restricted pages, public links lead to unrestricted pages, and maintenance links lead to pages undergoing maintenance.
- A set of access rights relations between users and pages, relating different classes of users to the pages they can access. Unregistered users can access only unre- stricted pages, registered users can access both restricted and unrestricted pages, and an administrator can access all pages, including pages under maintenance.

<!-- p.163 -->
- Data Model Verification with Relational Algebra users page unregistered unrestricted maintenance public private can access registered restricted maintenance administrator
- public can access can access can access private can access maintenance can access
- LEGEND
- A
- A
- B
- Set B r specializes set A
- There is a relation r
- B between sets A and B
- Figure 8.14: The data model of a simple Web site.
So far we have identified the sets involved in the relations, which we call their signature. To complete the description we need to indicate the rules that constrain relations among specific elements. For example we may:
- Exclude self loops from "links" relations; that is, specify that a page should not be directly linked to itself.
- Allow at most one type of link between two pages. Note that relations need not be symmetric; that is, the relation between A and B is distinct from the relation between B and A, so there can be a link of type private from A to B and a link of type public from B back to A.
- Require the Web site to be connected; that is, require that there be at least one way of following links from the home page to each other page of the site.
A data model can be visualized as a diagram with nodes corresponding to sets and edges representing relations, as in Figure 8.14.

<!-- p.164 -->
Finite State Verification
- module WebSite
- // Pages include three disjoint sets of links sig Page{ disj linksPriv, linksPub, linksMain: set Page }
- // Each type of link points to a particular class of page fact connPub{ all p: Page, s: Site | p.linksPub in s.unres } fact connPriv{ all p: Page, s: Site | p.linksPriv in s.res } fact connMain{ all p: Page, s: Site | p.linksMain in s.main }
- // Self loops are not allowed fact noSelfLoop{ no p: Page| p in p.linksPriv+p.linksPub+p.linksMain }
- // Users are characterized by the set of pages that they can access sig User{
- } pages: set Page
- // Users are partitioned into three sets part sig Administrator, Registered, Unregistered extends User {}
- // Unregistered users can access only the home page, and unrestricted pages fact accUnregistered{ all u: Unregistered, s: Site| u.pages = (s.home+s.unres)
- }
- // Registered users can access home, restricted and unrestricted pages fact accRegistered{ all u: Registered, s: Site| u.pages = (s.home+s.res+s.unres)
- }
- // Administrators can access all pages fact accAdministrator{ all u: Administrator, s: Site| u.pages = (s.home+s.res+s.unres+s.main)
- }
- // A web site includes one home page and three disjoint sets
- // of pages: restricted, unrestricted and maintenance static sig Site{ home: Page, disj res, unres, main: set Page
- } {
- // All pages are accessible from the home page ('ˆ' is transitive closure) all p: (res+unres+main)| p in home.ˆ(linksPub+linksPriv+linksMain)
- }
Figure 8.15: Alloy model of a Web site with different kinds of pages, users, and access rights (data model part). Continued in Figure 8.16.

<!-- p.165 -->
- Data Model Verification with Relational Algebra module WebSite
- // We consider one Web site that includes one home page
- // and some other pages fun initSite() { one s: Site| one s.home and some s.res and some s.unres and some s.main
- }
- // We consider one administrator and some registered and unregistered users fun initUsers() {one Administrator and some Registered and some Unregistered} fun init() { initSite() and initUsers()
- }
- // ANALYSIS
- // Verify if there exists a solution
- // with sets of cardinality at most 5 run init for 5
- // check if unregistered users can visit all unrestrited pages,
- // i.e., all unrestricted pages are connected to the home page with
- // at least a path of public links.
- // Perform analysis with sets of at most 3 objects.
- // '*' indicates the transtivie closure including the source element. assert browsePub{ all p: Page, s: Site| p in s.unres implies s.home in p.* linksPub
- } check browsePub for 3
Figure 8.16: Alloy model of a Web site with different kinds of pages, users, and access rights, continued from Figure 8.15.

<!-- p.166 -->
Finite State Verification
- We can reason about sets and relations using mathematical laws. For example, set union and set intersection obey many of the same algebraic laws as addition and subtraction of integers:
- A∪B = B∪A commutative law
- "
- "
- A∩B = B∩A
- (A∪B)∪C = A∪(B∪C) associative law
- "
- "
- (A∩B)∩C = A∩(B∩C)
- A∩(B∪C) = (A∩B)∪(A∩C) distributive law etc.
- These and many other laws together make up relational algebra, which is used extensively in database processing and has many other uses.
- It would be inconvenient to write down a data model directly as a collection of mathematical formulas. Instead, we use some notation whose meaning is the same as the mathematical formulas, but is easier to write, maintain, and comprehend. Alloy is one such modeling notation, with the additional advantage that it can be processed by a finite state verification tool.
- The definition of the data model as sets and relations can be formalized and verified with relational algebra by specifying signatures and constraints. Figure 8.15 presents a formalization of the data model of the Web site in Alloy. Keyword sig (signature) identifies three sets: Pages, User, and Site. The definition of set Pages also defines three disjoint relations among pages: linksPriv (private links), linksPub (public links), and linksMain (maintenance links). The definition of User also defines a relation between users and pages. User is partitioned into three disjoint sets (Administrator, Registered, and Unregistered). The definition of Site aggregates pages into the site and identifies the home page. Site is defined static since it is a fixed classification of objects.
- The keyword facts introduces constraints.6 The constraints connPub, connPriv and connMain restrict the target of the links relations, while noSelfLoop excludes links from a page to itself. The constraints accAdministrator, accRegistered, and accUnregistered map users to pages. The constraint that follows the definition of Site forces the Web site to be connected by requiring each page to belong to the transitive closure of links starting from the Web page (operator 'ˆ').
- A relational algebra specification may be over- or underconstrained. Overconstrained specifications are not satisfiable by any implementation, while underconstrained specifications allow undesirable implementations; that is, implementations that violate important properties.
- In general, specifications identify infinite sets of solutions, each characterized by a different set of objects and relations (e.g., the infinite set of Web sites with different sets of pages, users and correct relations among them). Thus in general, properties of a relational specification are undecidable because proving them would require examining an infinite set of possible solutions. While attempting to prove absence of a solution may be inconclusive, often a (counter) example that invalidates a property can be found within a finite set of small models.
- We can verify a specification over a finite set of solutions by limiting the cardinality
6The order in which relations and constraints are given is irrelevant. We list constraints after the relations they refer to.

<!-- p.167 -->
- Data Model Verification with Relational Algebra
- User_2
- Site_0 pages home unres res
- Page_1 linkPriv pages unres linksPub
- Page_0 linksPub
- Page_2
Figure 8.17: A Web site that violates the "browsability" property, because public page
Page 2 is not reachable from the home page using only unrestricted links. This diagram was generated by the Alloy tool.
of the sets. In the example, we first verify that the model admits solutions for sets with at most five elements (run init for 5 issued after an initialization of the system.) A positive outcome indicates that the specification is not overconstrained — there are no logical contradictions. A negative outcome would not allow us to conclude that no solution exists, but tells us that no "reasonably small" solution exists.
We then verify that the example is not underconstrained with respect to property browsePub that states that unregistered users must be able to visit all unrestricted pages by accessing the site from the home page. The property is asserted by requiring that all unrestricted pages belong to the reflexive transitive closure of the linkPub relation from the home page (here we use operator '*' instead of 'ˆ' because the home page is included in the closure). If we check whether the property holds for sets with at most three elements (check browsePub for 3) we obtain a counter-example like the one shown in Figure 8.17, which shows how the property can be violated.
The simple Web site in the example consists of two unrestricted pages (page 1, the home page, and page 2), one restricted page (page 0), and one unregistered user (user 2). User 2 cannot visit one of the unrestricted pages (page 2) because the only path from the home page to page 2 goes through the restricted page page 0. The property is violated because unrestricted browsing paths can be "interrupted" by restricted pages or pages under maintenance, for example, when a previously unrestricted page is reserved or disabled for maintenance by the administrator.
The problem appears only when there are public links from maintenance or re-

<!-- p.168 -->
Finite State Verification served pages, as we can check by excluding them:
- fact descendant{ all p: Page, s: Site| p in s.main+s.res implies no p.linksPub
- }
This new specification would not find any counter-example in a space of cardinality 3.
We cannot conclude that no larger counter-example exists, but we may be satisfied that there is no reason to expect this property to be violated only in larger models.

#### Summary
Finite state verification techniques fill an important niche in verifying critical properties of programs. They are particularly crucial where nondeterminism makes program testing ineffective, as in concurrent execution. In principle, finite state verification of concurrent execution and of data models can be seen as systematically exploring an enormous space of possible program states. From a user's perspective, the challenge is to construct a suitable model of the software that can be analyzed with reasonable expenditure of human and computational resources, captures enough significant detail for verification to succeed, and can be shown to be consistent with the actual software.

#### Further Reading
There is a large literature on finite state verification techniques reaching back at least to the 1960s, when Bartlett et al. [BSW69] employed what is recognizably a manual version of state space exploration to justify the corrrectness of a communication protocol.
A number of early state space verification tools were developed initially for communication protocol verification, including the Spin tool. Holzmann's journal description of Spin's design and use [Hol97], though now somewhat out of date, remains an adequate introduction to the approach, and a full primer and reference manual [Hol03] is available in book form.
- The ordered binary decision diagram representation of Boolean functions, used in the first symbolic model checkers, was introduced by Randal Bryant [Bry86]. The representation of transition relations as OBDDs in this chapter is meant to illustrate basic ideas but is simplified and far from complete; Bryant's survey paper [Bry92] is a good source for understanding applications of OBDDs, and Huth and Ryan [HR00]
provide a thorough and clear step-by-step description of how OBDDs are used in the
SMV symbolic model checker.
- Model refinement based on iterative refinements of an initial coarse model was introduced by Ball and Rajamani in the tools Slam [BR01a] and Bebop [BR01b], and by Henzinger and his colleagues in Blast [HJMS03]. The complementary refinement approach of FLAVERS was introduced by Dwyer and colleagues [DCCN04].
- Automated analysis of relational algebra for data modeling was introduced by
Daniel Jackson and his students with the Alloy notation and associated tools [Jac02].

<!-- p.169 -->
- Data Model Verification with Relational Algebra

#### Exercises
8.1. We stated, on the one hand, that finite state verification falls between basic flow analysis and formal verification in power and cost, but we also stated that finite state verification techniques are often designed to provide results that are tantamount to formal proofs of program properties. Are these two statements contradictory? If not, how can a technique that is less powerful than formal verification produce results that are tantamount to formal proofs?
8.2. Construct an ordered binary decision diagram (OBDD) for the proposition
- x ⇒y∨z
- (a) How does the size of the OBDD representation of
- (x∨y)∧¬(x∧y∧z) differ depending on which variable (x, y, or z) is first in the variable ordering
- (i.e., appears in the root node of the OBDD representation)? Is the size of the OBDD equivalent for some different orderings of the variables? Why or why not?
- (b) Predict whether the order of variables would make a difference for
- (x∨y∨z)∧¬(x∧y∧z)
8.4. A property like "if the button is pressed, then eventually the elevator will come"
is classified as a liveness property. However, the stronger real-time version "if the button is pressed, then the elevator will arrive within 30 seconds" is technically a safety property rather than a liveness property. Why?

<!-- p.170 -->
Finite State Verification

<!-- p.171 -->

### Part III

## Problems and Methods

<!-- p.172 -->
