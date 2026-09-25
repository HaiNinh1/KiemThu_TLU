# Pezzè & Young — Software Testing and Analysis: Process, Principles and Techniques — Chương 19: Program Analysis

> Nguồn: `Software Testing and Analysis - Process, Principles and Techniques.pdf` — trang 377–396 (PDF 564 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.377 -->

### Chapter 19

## Program Analysis
A number of automated analyses can be applied to software specifications and program source code. None of them are capable of showing that the specifications and the code are functionally correct, but they can cost-effectively reveal some common defects, as well as produce auxiliary information useful in inspections and testing.

#### Required Background
- Chapter 6
This chapter describes data flow analysis, a basic technique used in many static program analyses.
- Chapter 7
This chapter introduces symbolic execution and describes how it is used for checking program properties.
- Chapter 8
This chapter discusses finite state verification techniques applicable to models of programs. Static analysis of programs is often concerned with extracting models to which these techniques can be applied.

#### Overview
Automated program analysis techniques complement test and inspection in two ways.
First, automated program analyses can exhaustively check some important properties of programs, including those for which conventional testing is particularly ill-suited.
Second, program analysis can extract and summarize information for inspection and test design, replacing or augmenting human effort.
Conventional program testing is weak at detecting program faults that cause failures only rarely or only under conditions that are difficult to control. For example, conventional program testing is not an effective way to find race conditions between concurrent threads that interfere only in small critical sections, or to detect memory

<!-- p.378 -->
Program Analysis

#### Concurrency Faults
Concurrent threads are vulnerable to subtle faults, including potential deadlocks and data races. Deadlocks occur when each of a set of threads is blocked, waiting for another thread in the set to release a lock. Data races occur when threads concurrently access shared resources while at least one is modifying that resource.
Concurrency faults are difficult to reveal and reproduce. The nondeterministic nature of concurrent programs does not guarantee the same execution sequence between different program runs. Thus programs that fail during one execution may not fail during other executions with the same input data, due to the different execution orders.
Concurrency faults may be prevented in several ways. Some programming styles eliminate concurrency faults by restricting program constructs. For example, some safety critical applications do not allow more than one thread to write to any particular shared memory item, eliminating the possibility of concurrent writes (write-write races). Other languages provide concurrent programming constructs that enable simple static checks. For example, protection of a shared variable in Java synchronized blocks is easy to check statically. Other constructs are more difficult to check statically. For example, C and C++ libraries that require individual calls to obtain and release a lock can be used in ways that resist static verification.
access faults that only occasionally corrupt critical structures.1 These faults lead to failures that are sparsely scattered in a large space of possible program behaviors, and are difficult to detect by sampling, but can be detected by program analyses that fold the enormous program state space down to a more manageable representation.
- Manual program inspection is also effective in finding some classes of faults that are difficult to detect with testing. However, humans are not good at repetitive and tedious tasks, or at maintaining large amounts of detail. If program analysis is not capable of completely replacing human inspection for some class of faults, it can at least support inspection by automating extraction, summarization, and navigation through relevant information.
- Analysis techniques examine either the program source code or program execution traces. Techniques that work statically on the source code can exhaustively examine the whole program source code and verify properties of all possible executions, but are prone to false alarms that result from summarizing all possible and some impossible behaviors together. Techniques that work dynamically on actual execution states and traces do not suffer from the infeasible path problem, but cannot examine the execution space exhaustively.

#### Symbolic Execution in Program Analysis
Chapter 7 describes how symbolic execution can prove that a program satisfies specifications expressed in terms of invariants and pre and postconditions. Unfortunately, producing complete formal specifications with all the required pre and postconditions
1Concurrency and memory faults are further discussed in the sidebars on pages 356 and 357.

<!-- p.379 -->
- Symbolic Execution in Program Analysis

#### Memory Faults
- Dynamic memory access and allocation are vulnerable to program faults, including null pointer dereference, illegal access, and memory leaks. These faults can lead to memory corruption, misinterpretation or illegal access to memory structures, or mem- ory exhaustion. Common forms of these faults include the notorious buffer overflow problem in C programs (whether the dynamic access is through a pointer or an out- of-bounds array index), access through a "dangling" pointer to either dynamically al- located memory or the local memory of a procedure (C function), and slow leakage of memory in shared dynamic data structures where it is difficult to determine which portions of the structure are still accessible. These faults are difficult to reveal through testing because, in many cases, they do not cause immediate or certain failure. Pro- grams may fail only in unusual circumstances (which may be exploited to subvert security), and typically execute without overt problems for some time before failing while executing code far from the original fault.
- For example, program cgi decode presented in Figure 12.1, page 213 increments the pointer eptr twice consecutively without checking for buffer termination:
- } else if (c == '%') {
- /* Case 2: '%xx' is hex for character xx */ int digit high = Hex Values[*(++eptr)];
int digit low
- = Hex Values[*(++eptr)];
- If executed with an input string terminated by %x, where x is an hexadecimal digit, the program incorrectly scans beyond the end of the input string and can corrupt mem- ory. However, the failure may occur much after the execution of the faulty statement, when the corrupted memory is used. Because memory corruption may occur rarely and lead to failure more rarely still, the fault is hard to detect with traditional testing techniques.
- In languages that require (or allow) a programmer to explicitly control deallocation of memory, potential faults include deallocating memory that is still accessible through pointers (making them dangerous dangling pointers to memory that may be recycled for other uses, with different data types) or failing to deallocate memory that has be- come inaccessible. The latter problem is known as a memory leak. Memory leaks are pernicious because they do not cause immediate failure and may in fact lead to memory exhaustion only after long periods of execution; for this reason they often escape unit testing and show up only in integration or system test, or in actual use, as discussed in the sidebar on page 409. Even when failure is observed, it can be difficult to trace the failure back to the fault.
- Memory access failures can often be prevented by using appropriate program con- structs and analysis tools. The saferC dialect of the C language, used in avionics ap- plications, limits use of dynamic memory allocation (an application of the restriction principle of Chapter 3), eliminating the possibility of dangling pointers and memory leaks. Java dynamically checks for out-of-bounds array indexing and null pointer deref- erences, throwing an exception immediately if access rules are violated (an application of the sensitivity principle). Many modern programming languages employ automatic storage deallocation (garbage collection), likewise preventing dangling pointers.

<!-- p.380 -->
Program Analysis is rarely cost-effective. Moreover, even when provided with a complete formal specification, verification through symbolic execution may require solving predicates that exceed the capacity of modern constraint solvers.
- Symbolic execution techniques find wider application in program analysis tools that aim at finding particular, limited classes of program faults rather than proving program correctness. Typical applications include checking for use of uninitialized memory, memory leaks, null pointer dereference, and vulnerability to certain classes of attack such as SQL injection or buffer overflow. Tools for statically detecting these faults make few demands on programmers. In particular, they do not require complete program specifications or pre- and postcondition assertions, and they range from moderately expensive (suitable for daily or occasional use) to quite cheap (suitable for instant feedback in a program editor).
- In addition to focusing on particular classes of faults, making a static program analysis efficient has a cost in accuracy. As discussed in Chapter 2, the two basic ways in which we can trade efficiency for accuracy are abstracting details of execution to fold the state space or exploring only a sample of the potential program state space. All symbolic execution techniques fold the program state space to some extent. Some fold it far enough that it can be exhaustively explored, incurring some pessimistic inaccuracy but no optimistic inaccuracy. Others maintain a more detailed representation of program states, but explore only a portion of the state space. In that way, they resemble conventional testing.

#### Symbolic Testing
The basic technique of executing a program with symbolic values can be applied much like program testing. The values of some variables are summarized to elements of a small set of symbolic values. For example, if analysis is concerned with misuse of pointers, values for a pointer variable might be taken from the set
- {null,notnull,invalid,unknown}
Values of other variables might be represented by a constraint or elided entirely. Since the representation of program state may not include enough information to determine the outcome of a conditional statement, symbolic execution can continue down either or both branches, possibly accumulating constraints in the program state. Unlike formal program verification using symbolic execution, symbolic testing does not follow every possible program execution path until all representations of all possible program states have been visited. It may explore paths to a limited depth or prune exploration by some other criterion, such as a heuristic regarding the likelihood that a particular path is really executable and leads to a potential failure.
- Symbolic testing is a path-sensitive analysis: We may obtain different symbolic states by exploring program paths to the same program location. Usually it is also at least partly context sensitive, exploring execution through different procedure call and return sequences. The combination of path and context sensitivity is a key strength of symbolic testing, which can produce a warning with a detailed description of how a particular execution sequence leads to a potential failure, but it is also very costly. Often

<!-- p.381 -->
- Summarizing Execution Paths the ways in which the values passed to a procedure can affect execution are limited, and it is possible to build up a model of a procedure's effects by memoizing entry and exit conditions. A new path need be explored only when symbolic execution encounters an entry condition that differs from previously encountered conditions. Models of unchanged portions of a system, including external libraries, can be retained for future analysis.
Specializing the analysis to detect only a few classes of faults, and exploring a sample of program execution paths rather than attempting to summarize all possible behaviors, produce error reports that are more precise and focused than those that could be obtained from an attempt to verify program correctness. Nonetheless, abstraction in the symbolic representation of program state can lead to situations in which an apparent program fault is not actually possible. For example, a failure that appears to be possible when a loop body is executed zero times may actually be impossible because the loop always executes at least once. False alarms degrade the value of analysis, and a developer or tester who must wade through many false alarms (expending considerable effort on manually checking each one) will soon abandon the static checking tool. It is particularly frustrating to users if the same false alarm appears each time a program is re-analyzed; an essential facility of any static checking tool is suppression of warnings that have previously been marked as false or uninteresting.
A symbolic testing tool can simply prune execution paths whose execution conditions involve many constraints, suggesting a high likelihood of infeasibility, or it may suppress reports depending on a combination of likelihood and severity. A particularly useful technique is to order warnings, with those that are almost certainly real program faults given first. It is then up to the user to decide how far to dig into the warning list.

#### Summarizing Execution Paths
If our aim is to find all program faults of a certain kind (again focusing on a limited class of faults, such as pointer misuse or race conditions), then we cannot simply prune exploration of certain program paths as in symbolic testing. We must instead abstract far enough to fold the state space down to a size that can be exhaustively explored. This is essentially the approach taken in flow analysis (Chapter 6) and finite state verification (Chapter 8). A variety of useful and efficient program analyses can be constructed from those basic techniques.
A useful class of analyses are those in which all the represented data values can be modeled by states in a finite state machine (FSM), and operations in the program text trigger state transitions. For example, a pointer variable can be represented by a machine with three states representing an invalid value, a possibly null value, and a value that is definitely not null. Deallocation triggers a transition from the non-null state to the invalid state. Deallocation in the possibly null state is noted as a potential misuse, as is a dereference in the possibly null or invalid states. A conditional branch may also trigger a state transition. For example, testing a pointer for non-null triggers a transition from the possibly null state to the definitely non-null state.
An important design choice is whether and how to merge states obtained along different execution paths. Conventional data flow analysis techniques merge all the

<!-- p.382 -->
Program Analysis states encountered at a particular program location. Where the state obtained along one execution path is a state of an FSM, a summary of states reachable along all paths can be represented by a set of FSM states (the powerset lattice construct described in Chapter 6). Most finite state verification techniques, on the other hand, are path sensitive and never merge states. In fact, this is the primary difference between finite state verification and flow analysis.
- Once again, modeling procedure call and return is particularly delicate. A complete path- and context-sensitive analysis is likely to be much too expensive, but throwing away all context information may cause too many false alarms. The compromise approach described here for symbolic testing, in which (entry, exit) state pairs are cached and reused, is again applicable.

#### Memory Analysis
The analyses described in the preceding sections are called static because they do not involve conventional program execution (although the line between symbolic testing and conventional testing is fuzzy). While only static analyses can fold the program state space in a way that makes exhaustive analysis possible, dynamic analyses based on actual program execution can amplify the usefulness of test execution. An example of this is dynamic memory analysis, which amplifies the sensitivity of test execution for detecting misuse of dynamically allocated or referenced memory structures.
- As discussed in the sidebar on page 357, language support and disciplined programming can reduce the incidence of memory faults and leaks. Some programming languages, such as C, do not provide run-time protection against prevent memory faults. In these languages, faults in management of allocated memory can lead to unpredictable failures. Failure can occur when corrupted memory or references are used, far from the fault, making it difficult to diagnose the failure. Moreover, since observable failure may or may not occur, memory faults can be difficult to eliminate with testing.
- Consider for example the C program in Figure 19.1 that invokes function cgi decode presented in Figure 12.1 of Chapter 12 (page 213). The program translates cgi-encoded strings to ASCII strings. It invokes function cgi decode with an output parameter outbuf of fixed length, and can overrun the output buffer if executed with an input parameter that yields an ASCII string longer than outbuf. The corrupted memory does not cause immediate or certain failure, and thus the fault can remain uncaught during testing.
- Memory analysis dynamically traces memory accesses to detect misuse as soon as it occurs, thus making potentially hidden failures visible and facilitating diagnosis. For example, Figure 19.2 shows an excerpt of the results of dynamic analysis of program cgi decode with the Purify dynamic memory analysis tool. The result is obtained by executing the program with a test case that produces an output longer than 10 ASCII characters. Even if the test case execution would not otherwise cause a visible failure, the dynamic analysis detects an array bounds violation and indicates program locations related to the fault.
- Figure 19.3 shows states of a memory location relevant for detecting misuse. A dynamic memory analysis tool modifies the program (usually by instrumenting object

<!-- p.383 -->
- Memory Analysis int cgi decode(char *encoded, char *decoded);
- /* Requirement: The caller must allocated adequate space for the output
- * string "decoded". Due to the nature of the CGI escaping, it is enough
- * for decoded to have the same size as encoded. Encoded is assumed
- * to be a null-terminated C string.
- */ int main (int argc, char *argv[]) { char sentinel pre[] = "2B2B2B2B2B";
- = "AndPlus+%26%2B+%0D%"; char subject[]
char sentinel post[] = "26262626";
char *outbuf = (char *) malloc(10); /* And just hope it's enough ... */ int return code;
- /* stub init table(); */ printf("First test, subject into outbuf\n");
return code = cgi decode(subject, outbuf);
printf("Original: %s\n", subject);
printf("Decoded:
- %s\n", outbuf); printf("Return code: %d\n", return code);
printf("Second test, argv[1] into outbuf\n");
printf("Argc is %d\n", argc);
assert(argc == 2);
return code = cgi decode(argv[1], outbuf);
printf("Original: %s\n", argv[1]);
printf("Decoded:
- %s\n", outbuf); printf("Return code: %d\n", return code);
- }
Figure 19.1: A C program that invokes the C function cgi decode of Figure 12.1 with memory for outbuf allocated from the heap.

<!-- p.384 -->
Program Analysis
[I] Starting main
[E] ABR: Array bounds read in printf {1 occurrence}
Reading 11 bytes from 0x00e74af8 (1 byte at 0x00e74b02 illegal)
Address 0x00e74af8 is at the beginning of a 10 byte block
Address 0x00e74af8 points to a malloc'd block in heap 0x00e70000
Thread ID: 0xd64
[E] ABR: Array bounds read in printf {1 occurrence}
Reading 11 bytes from 0x00e74af8 (1 byte at 0x00e74b02 illegal)
Address 0x00e74af8 is at the beginning of a 10 byte block
Address 0x00e74af8 points to a malloc'd block in heap 0x00e70000
Thread ID: 0xd64
[E] ABWL: Late detect array bounds write {1 occurrence}
Memory corruption detected, 14 bytes at 0x00e74b02
Address 0x00e74b02 is 1 byte past the end of a 10 byte block at 0x00e74af8
Address 0x00e74b02 points to a malloc'd block in heap 0x00e70000
63 memory operations and 3 seconds since last-known good heap state
Detection location - error occurred before the following function call printf
- [MSVCRT.dll]
Allocation location malloc
- [MSVCRT.dll]
[I] Summary of all memory leaks... {482 bytes, 5 blocks}
[I] Exiting with code 0 (0x00000000)
Process time: 50 milliseconds
[I] Program terminated ...
Figure 19.2: Excerpts of Purify verification tool transcript. Purify has monitored memory allocation during execution and has detected buffer array out of bounds errors.

<!-- p.385 -->
- Lockset Analysis
- Unallocated allocate
- (unwritable and unreadable) deallocate
Allocated and uninitialized
- Allocated and initialized deallocate (writable, but unreadable)
- (readable and writable) initialize
Figure 19.3: States of a memory location for dynamic memory analysis (adapted from
Hastings and Joyce [HJ92]).
code) to trace memory access. The instrumented program records the state of each memory location and detects accesses incompatible with the current state. It detects attempts to access unallocated memory or read from uninitialized memory locations.
For example, array bounds violations can be detected by adding a small set of memory locations with state unallocated before and after each array. Attempts to access these locations are detected immediately.
Memory leaks can be detected by running a garbage detector, which is the analysis portion of a garbage collector. Garbage collectors automatically identify unused memory locations and free them. Garbage detection algorithms implement the identification step by recursively following potential pointers from the data and stack segments into the heap, marking all referenced blocks, and thereby identifying allocated blocks that are no longer referenced by the program. Blocks allocated but no longer directly or transitively referenced are reported as possible memory leaks.

#### Lockset Analysis
Data races are hard to reveal with testing, due to nondeterministic interleaving of threads in a concurrent program. Statically exploring the execution space is computationally expensive, and suffers from the approximated model of computation, as discussed in Chapter 8. Dynamic analysis can greatly amplify the sensitivity of testing to detect potential data races, avoiding the pessimistic inaccuracy of finite state verification while reducing the optimistic inaccuracy of testing.
Data races are commonly prevented by imposing a locking discipline, such as the rule every variable shared between threads must be protected by a mutual exclusion lock. Dynamic lockset analysis reveals potential data races by detecting violation of the locking discipline.
Lockset analysis identifies the set of mutual exclusion locks held by threads when accessing each shared variable. Initially, each shared variable is associated with all available locks. When a thread accesses a shared variable v, lockset analysis intersects the current set of candidate locks for v with the locks held by that thread. The set of candidate locks that remains after executing a set of test cases is the set of locks that were always held by threads accessing that variable. An empty set of locks for a shared variable v indicates that no lock consistently protects v.

<!-- p.386 -->
Program Analysis
Thread
- Program trace locks held lockset (x)
- { }
- {lck1, lck2} thread A
- lock(lck1)
- {lck1} x=x+1;
- {lck1} unlock(lck1)
- { } thread B
- lock(lck2)
- {lck2} x=x+1;
- { } unlock(lck2)
- { }
Figure 19.4: Threads accessing the same shared variable with different locks. (Adapted from Savage et al. [SBN+97])
- The analysis of the two threads in Figure 19.4 starts with two locks associated with variable x. When thread A locks lck1 to access x, the lockset of x is intersected with the locks hold by A. When thread B locks lck2 to access x, the intersection of the lockset of x with the current set of locks becomes empty, indicating that no locks consistently protect x.
- This simple locking discipline is violated by some common programming practices: Shared variables are frequently initialized without holding a lock; shared variables written only during initialization can be safely accessed without locks; and multiple readers can be allowed in mutual exclusion with single writers. Lockset analysis can be extended to accommodate these idioms.
- Initialization can be handled by delaying analysis till after initialization. There is no easy way of knowing when initialization is complete, but we can consider the initialization completed when the variable is accessed by a second thread.
- Safe simultaneous reads of unprotected shared variables can also be handled very simply by enabling lockset violations only when the variable is written by more than one thread. Figure 19.5 shows the state transition diagram that enables lockset analysis and determines race reports. The initial virgin state indicates that the variable has not been referenced yet. The first access moves the variable to the exclusive state.
Additional accesses by the same thread do not modify the variable state, since they are considered part of the initialization procedure. Accesses by other threads move to states shared and shared-modified that record the type of access. The variable lockset is updated in both shared and shared-modified states, but violations of the policy are reported only if they occur in state shared-modified. In this way, read-only concurrent accesses do not produce warnings.
- To allow multiple readers to access a shared variable and still report writers' data races, we can simply distinguish between the set of locks held in all accesses from the

<!-- p.387 -->
- Extracting Behavior Models from Execution
- Virgin write
- Exclusive write/new thread read/write/first thread
- Shared-Modified read/new thread read
- Shared write
Figure 19.5: The state transition diagram for lockset analysis with multiple read accesses.
set of locks held in write accesses.

#### Extracting Behavior Models from Execution
Executing a test case reveals information about a program. Behavior analysis can gather information from executing several test cases and synthesize a model that characterizes those executions and, to the extent that they are representative, other executions as well.
Program executions produce information about the behavior of programs. Test case execution samples the program behavior but does not produce general models.
Behavior analysis generalizes single executions and produces models of the behavior of the programs. Behavior models summarize the results of the analyzed executions, and approximate the overall behavior of the programs to the extent that the analyzed executions sample the execution spaces.
One kind of behavior model can be expressed as predicates on the values of program variables at selected execution points. For example, a behavior model computed at the exit point of AVL tree method insert, shown in Figure 19.6, could describe the behavior of the method with the following predicates:
father > left father < right diffHeight one of {−1,0,1}
These predicates indicate that, in all observed executions of the insert method, the
AVL tree properties of node ordering and tree balance were maintained.
A model like this helps test designers understand the behavior of the program and the completeness of the test suite. We can easily see that the test suite produces AVL trees unbalanced both to the right and to the left, albeit within the AVL allowance. A predicate like diffHeight == 0

<!-- p.388 -->
Program Analysis would indicate the absence of test cases producing unbalanced trees, and thus possibly incomplete test suites.
- Behavior analysis produces a model by refining an initial set of predicates generated from templates. Figure 19.7 illustrates a sample set of predicate templates. Instantiating all templates for all variables at all program points would generate an enormous number of initial predicates, many of which are useless. Behavior analysis can be optimized by indicating the points in the program at which we would like to extract behavior models and the variables of interest at those points. The instruction recordData(t, t.left, t.right) in Figure 19.6 indicates both the point at which variables are monitored (immediately before returning from the method) and the monitored variables (the fields of the current node and of its left and right children).
- The initial set of predicates is refined by eliminating those violated during execution. Figure 19.9 shows two behavior models for the method insert shown in Figure 19.6. The models were derived by executing the two test cases shown in Figure
19.8. The model for test testCaseSingleValues shows the limitations of a test case that assigns only three values, producing a perfectly balanced tree. The predicates correctly characterize that execution, but represent properties of a small subset of AVL trees.
The behavioral model obtained with test testCaseRandom provides more information about the method. This test case results in 300 invocations of the method with randomly generated numbers. The model indicates that the elements are inserted correctly in the AVL tree (for each node father, left < father < right) and the tree is balanced as expected (diffHeight one of {−1,0,1}). The models provide additional information about the test cases. All inserted elements are nonnegative (left >= 0). The model also includes predicates that are not important or can be deduced from others. For example, fatherHeight >= 0 can easily be deduced from the code, while father >= 0 is a consequence of left >= 0 and left < father.
- As illustrated in the example, the behavior model is neither a specification of the program nor a complete description of the program behavior, but rather a representation of the behavior experienced so far. Additional executions can further refine the behavior model by refining or eliminating predicates.
- Some conditions may be coincidental; that is they may happen to be true only of the small portion of the program state space that has been explored by particular set of test cases. We can reduce the effect of coincidental conditions by computing a probability of coincidence, which can be estimated by counting the number of times the predicate is tested. Conditions are considered valid if their coincidental probability falls below a threshold. For example, father >= 0 may occur coincidentally with a probability of
0.5, if it is verified by a single execution, but the probability decreases to 0.5n, if it is verified by n executions. With a threshold of 0.05%, after two executions with father =
7, the analysis will consider valid the predicate father = 7, but not father >= 0 yet, since the latter still has a high probability of being coincidental. Two additional executions with different positive outcomes will invalidate predicate father = 7 and will propose father >= 0, since its probability will be below the current threshold. The predicate father >= 0 appears in the model obtained from testCaseRandom, but not in the model obtained from testCaseSingleValues because it occurred 300 times in the execution of testCaseRandom but only 3 times in the execution of testCaseSingleValues.
- Behavior models may help in many ways: during testing to help validate the thor-

<!-- p.389 -->
- Extracting Behavior Models from Execution
- /**
- * Internal method to insert into a subtree.
- *
- * @param x
- * the item to insert.
- * @param t
- * the node that roots the tree.
- * @return the new root.
- */ private AvlNode insert(Comparable x, AvlNode t) { if (t == null)
t = new AvlNode(x, null, null);
else if (x.compareTo(t.element) < 0) { t.left = insert(x, t.left);
if (height(t.left) - height(t.right) == 2)
if (x.compareTo(t.left.element) < 0)
t = rotateWithLeftChild(t);
else t = doubleWithLeftChild(t);
- } else if (x.compareTo(t.element) > 0) { t.right = insert(x, t.right);
if (height(t.right) - height(t.left) == 2)
if (x.compareTo(t.right.element) > 0)
t = rotateWithRightChild(t);
else t = doubleWithRightChild(t);
- } else ; // Duplicate; do nothing t.height = max(height(t.left), height(t.right)) + 1;
recordData(t, t.left, t.right);
return t;
- }
Figure 19.6: A Java method for inserting a node into an AVL tree [Wei07].∗
∗Adapted from source code from the text DATA STRUCTURES & ALGORITHM ANALYSIS IN JAVA by
Weiss, c⃝2007, 1999 Pearson Education, Inc. Reproduced by permission of Pearson Education, Inc. All rights reserved.

<!-- p.390 -->
Program Analysis
Over any variable x:
- x = a constant
- x = uninit uninitialized
- x = {a,b,c} for a small set of values small value set
Over a single numeric variable x:
- x ≥a, x ≤b, a ≤x ≤b in a range
- x̸ = 0 nonzero
- x ≡a (mod b)
modulus
- x¬ ≡a (mod b)
nonmodulus
Over two numeric variables x and y:
- y = ax+b linear relationship
- x ≤y, x < y, x = y, x̸ = y ordering relationship
- x = fn(y)
functions
Over the sum of two numeric variables x+y:
- x+y ≥a, x+y ≤b, a ≤x+y ≤b in a range
- x+y̸ = 0 nonzero
- x+y ≡a (mod b)
modulus
- x+y¬ ≡a (mod b)
nonmodulus
Over three numeric variables x, y and z:
- z = ax+by+c linear relationship
- z = fn(x,y)
functions
Over a single sequence variable:
range
- minimum and maximum sequence values, ordered lexicographically element ordering
- non-decreasing, non-increasing, equal
Over two sequence variables x and y:
- y = ax+b elementwise linear relationship
- x ≤y, x < y, x = y, x̸ = y performed lexicographically comparison
- x is a subsequence of y subsequence relationship
- x is the reverse of y reversal
Over a sequence of a numeric variable s:
- x ∈s membership where a, b, and c denote constants, fn denotes a built-in function, and uninit denotes an uninitialized value.
The name of the variable denotes its value at the considered point of execution; origx indicates the original value of variable x, that is, the value at the beginning of the considered execution.
Figure 19.7: A sample set of predicate patterns implemented by the Daikon behavior analysis tool.

<!-- p.391 -->
- Extracting Behavior Models from Execution private static void testCaseSingleValues() {
- AvlTree t = new AvlTree(); t.insert(new Integer(5));
t.insert(new Integer(2));
t.insert(new Integer(7));
- } private static void testCaseRandom(int nTestCase) {
- AvlTree t = new AvlTree(); for (int i = 1; i < nTestCase; i++) { int value = (int) Math.round(Math.random() * 100);
t.insert(new Integer(value));
- }
- }
Figure 19.8: Two test cases for method insert of Figure 19.6. testCaseSingleValues inserts 5, 2, and 7 in this order; testCaseRandom inserts 300 randomly generated integer values.
oughness of tests, during program analysis to help understand program behavior, during regression test to compare the behavior of different versions or configurations, during test of component-based software systems to compare the behavior of components in different contexts, and during debugging to identify anomalous behavior and understand its causes.

#### Open Research Issues
Program analysis research for fault detection and assurance is in a period of productive ferment, with every prospect of rapid advance for at least another decade. Some techniques initially introduced decades ago, now revisited or rediscovered, have become practical at last due to vastly increased computing resources and improvements in fundamental underlying algorithms, such as alias analysis and interprocedural data flow analysis.
One important thread of foundational research involves clarifying the relations among finite state verification techniques, techniques based on flow analysis, and type (or type and effect) systems. These once distinct approaches to verifying program properties now blur at the edges, and each is enriching the others. At the same time, research in the programming languages community and that in the software engineering research community are intertwining as much as at any time since they were one in the late 1970s.
Dynamic analysis (aside from conventional testing) was once relegated to debugging and performance analysis, but has recently become an important approach for

<!-- p.392 -->
Program Analysis
Behavior model for testCaseSingleValues father one of {2, 5, 7} left == 2 right == 7 leftHeight == rightHeight rightHeight == diffHeight leftHeight == 0 rightHeight == 0 fatherHeight one of {0, 1}
Behavior model for testCaseRandom father >= 0 left >= 0 father > left father < right left < right fatherHeight >= 0 leftHeight >= 0 rightHeight >= 0 fatherHeight > leftHeight fatherHeight > rightHeight fatherHeight > diffHeight rightHeight >= diffHeight diffHeight one of {−1,0,1} leftHeight - rightHeight + diffHeight == 0
Figure 19.9: The behavioral models for method insert of Figure 19.6. The model was obtained using Daikon with test cases testCaseSingleValues and testCaseRandom shown in Figure 19.8.

<!-- p.393 -->
- Extracting Behavior Models from Execution constructing and refining models of program behavior. Synergistic combinations of static program analysis, dynamic analysis, and testing are a promising avenue of further research.

#### Further Reading
Readings on some of the underlying techniques in program analysis are suggested in
Chapters 5, 6, 7, and 8. In addition, any good textbook on compiler construction will provide useful basic background on extracting models from program source code.
A recent application of symbolic testing described by Bush, Pincus, and Sielaff
[BPS00] is a good example of the revival of an approach that found little practical application when first introduced in the 1970s. Aside from exploiting vastly greater computing capacity, the modern version of the technique improves on the original in several ways, most notably better managing communication of analysis results to the user. Coen-Porisini et al. [CPDGP01] describe a modern application of symbolic execution in constructing a rigorous demonstration of program properties by exploiting limitations of an application domain.
Savage et al. [SBN+97] introduced the lockset analysis technique, which has influenced a great deal of subsequent research in both static and dynamic analyses of multi-threaded software. The Daikon tool and its approach to behavioral model extraction were introduced by Ernst et al. [ECGN01].

#### Exercises
19.1. We claimed that Java synchronized(l) { block } is easier to check statically than separate lock(l) and unlock(l) operations.
Give an example of how it could be harder to verify that lock(l) and unlock(l)
operations protect a particular variable access than to verify that the access is protected by a synchronized(l) { . . . }.
19.2. Although Java synchronized blocks make analysis of locking easy relative to individual lock(l) and unlock(l) operations, it is still possible to construct Java programs for which a static program analysis will not be able to determine whether access at a particular program location is always protected by the same lock.
Give an example of this, with an explanation. (Hint: Each lock in Java is identified by a corresponding object.)
19.3. A fundamental facility for symbolic testing and many other static analysis techniques is to allow the user to note that a particular warning or error report is a false alarm, and to suppress it in future runs of the analysis tool. However, it is possible that a report that is a false alarm today might describe a real fault sometime later, due to program changes. How might you support the "revival" of suppressed error reports at appropriate times and points? Discuss the advantages and disadvantages of your approach.

<!-- p.394 -->
Program Analysis
19.4. Suppose we choose to model a program execution state with four pieces of in-
- formation — the program location (control point) and the states of four Boolean variables w,x,y,and z — and suppose each of those variables is modeled by a finite state machine (FSM) with three states representing possible values (unini- tialized, true, and false).
- If we were modeling just the possible values of w, a natural choice would be to la- bel each program location with an element from a powerset lattice in which each lattice element represents a subset of automaton states. If we model w,x,y,and z, there are at least two different ways we could represent values at each program location: As a set of tuples of FSM states or as a tuple of sets of FSM states. What are the advantages and disadvantages of each of these representation choices?
- How might your choice depend on the property you were attempting to verify?

<!-- p.395 -->

### Part IV

## Process

<!-- p.396 -->
