# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Chương 5: Data Flow Testing

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 144–166 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.144 -->

#### Data Flow Testing
- An error does not become truth by reason of multiplied propagation, nor does truth become error because nobody sees it.
- — Mohandas Karamchand Gandhi

#### GENERAL IDEA
A program unit, such as a function, accepts input values, performs computations while assigning new values to local and global variables, and, finally, produces output values. Therefore, one can imagine a kind of "flow" of data values between variables along a path of program execution. A data value computed in a certain step of program execution is expected to be used in a later step. For example, a program may open a file, thereby obtaining a value for a file pointer; in a later step, the file pointer is expected to be used. Intuitively, if the later use of the file pointer is never verified, then we do not know whether or not the earlier assignment of value to the file pointer variable is all right. Sometimes, a variable may be defined twice without a use of the variable in between. One may wonder why the first definition of the variable is never used. There are two motivations for data flow testing as follows. First, a memory location corresponding to a program variable is accessed in a desirable way. For example, a memory location may not be read before writing into the location. Second, it is desirable to verify the correctness of a data value generated for a variable—this is performed by observing that all the uses of the value produce the desired results.
- The above basic idea about data flow testing tells us that a programmer can perform a number of tests on data values, which are collectively known as data flow testing. Data flow testing can be performed at two conceptual levels: static data flow testing and dynamic data flow testing. As the name suggests, static data flow testing is performed by analyzing the source code, and it does not involve actual execution of source code. Static data flow testing is performed to reveal potential defects in programs. The potential program defects are commonly known as data
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.145 -->
- 5.2 DATA FLOW ANOMALY flow anomaly. On the other hand, dynamic data flow testing involves identifying program paths from source code based on a class of data flow testing criteria.
- The reader may note that there is much similarity between control flow testing and data flow testing. Moreover, there is a key difference between the two approaches. The similarities stem from the fact that both approaches identify program paths and emphasize on generating test cases from those program paths. The difference between the two lies in the fact that control flow test selection criteria are used in the former, whereas data flow test selection criteria are used in the latter approach.
- In this chapter, first we study the concept of data flow anomaly as identified by Fosdick and Osterweil [1]. Next, we discuss dynamic data flow testing in detail.

#### DATA FLOW ANOMALY
An anomaly is a deviant or abnormal way of doing something. For example, it is an abnormal situation to successively assign two values to a variable without using the first value. Similarly, it is abnormal to use a value of a variable before assigning a value to the variable. Another abnormal situation is to generate a data value and never use it. In the following, we explain three types of abnormal situations concerning the generation and use of data values. The three abnormal situations are called type 1, type 2, and type 3 anomalies [1]. These anomalies could be manifestations of potential programming errors. We will explain why program anomalies need not lead to program failures.
- Defined and Then Defined Again (Type 1): Consider the partial sequence of computations shown in Figure 5.1, where f1(y) and f2(z) denote functions with the inputs y and z, respectively. We can interpret the two statements in Figure 5.1 in several ways as follows:
- The computation performed by the first statement is redundant if the second statement performs the intended computation.
- The first statement has a fault. For example, the intended first compu- tation might be w = f1(y).
- The second statement has a fault. For example, the intended second computation might be v = f2(z).
- A fourth kind of fault can be present in the given sequence in the form of a missing statement between the two. For example, v = f3(x) may be the desired statement that should go in between the two given statements.
- : x = f1(y)
x = f2(z)
- :
Figure 5.1
- Sequence of computations showing data flow anomaly.

<!-- p.146 -->
- DATA FLOW TESTING
- It is for the programmer to make the desired interpretation, though one can interpret the given two statements in several ways, However, it can be said that there is a data flow anomaly in those two statements, indicating that those need to be examined to eliminate any confusion in the mind of a code reader.
- Undefined but Referenced (Type 2): A second form of data flow anomaly is to use an undefined variable in a computation, such as x = x −y −w, where the variable w has not been initialized by the programmer. Here, too, one may argue that though w has not been initialized, the programmer intended to use another initialized variable, say y, in place of w. Whatever may be the real intention of the programmer, there exists an anomaly in the use of the variable w, and one must eliminate the anomaly either by initializing w or replacing w with the intended variable.
- Defined but Not Referenced (Type 3): A third kind of data flow anomaly is to define a variable and then to undefine it without using it in any subsequent computation. For example, consider the statement x = f (x, y) in which a new value is assigned to the variable x. If the value of x is not used in any subsequent computation, then we should be suspicious of the computation represented by x = f (x, y). Hence, this form of anomaly is called "defined but not referenced."
- Huang [2] introduced the idea of "states" of program variables to identify data flow anomaly. For example, initially, a variable can remain in an "undefined"
(U ) state, meaning that just a memory location has been allocated to the variable but no value has yet been assigned. At a later time, the programmer can perform a computation to define (d) the variable in the form of assigning a value to the variable—this is when the variable moves to a "defined but not referenced" (D)
state. At a later time, the programmer can reference (r), that is, read, the value of the variable, thereby moving the variable to a "defined and referenced" state (R).
The variable remains in the R state as long as the programmer keeps referencing the value of the variable. If the programmer assigns a new value to the variable, the variable moves back to the D state. On the other hand, the programmer can take an action to undefine (u) the variable. For example, if an opened file is closed, the value of the file pointer is no more recognized by the underlying operating system, and therefore the file pointer becomes undefined. The above scenarios describe the normal actions on variables and are illustrated in Figure 5.2.
- However, programmers can make mistakes by taking the wrong actions while a variable is in a certain state. For example, if a variable is in the state U —that is, the variable is still undefined—and a programmer reads (r) the variable, then the variable moves to an abnormal (A) state. The abnormal state of a variable means that a programming anomaly has occurred. Similarly, while a variable is in the state
D and the programmer undefines (u) the variable or redefines (d) the variable, then the variable moves to the abnormal (A) state. Once a variable enters the abnormal state, it remains in that state irrespective of what action—d, u, or r —is taken. The actions that take a variable from a desired state, such as U or D, to an abnormal state are illustrated in Figure 5.2.

<!-- p.147 -->
- 5.3 OVERVIEW OF DYNAMIC DATA FLOW TESTING u d
- U
- D
- R d r r u
- d, u r
- A d, u, r
Legend:
- States
- Actions
- U: Undefined d: Define
- D: Defined but not referenced r: Reference
- R: Defined and referenced u: Undefine
- A: Abnormal
- State transition diagram of a program variable. (From ref. 2. © 1979 IEEE.)
Figure 5.2
- Now it is useful to make an association between the type 1, type 2, and type 3 anomalies and the state transition diagram shown in Figure 5.2. The type 1, type 2, and type 3 anomalies are denoted by the action sequences dd, ur, and du, respectively, in Figure 5.2.
- Data flow anomaly can be detected by using the idea of program instrumentation. Intuitively, program instrumentation means incorporating additional code in a program to monitor its execution status. For example, we can write additional code in a program to monitor the sequence of states, namely the U , D, R, and A, traversed by a variable. If the state sequence contains the dd, ur, and du subsequence, then a data flow anomaly is said to have occurred.
- The presence of a data flow anomaly in a program does not necessarily mean that execution of the program will result in a failure. A data flow anomaly simply means that the program may fail, and therefore the programmer must investigate the cause of the anomaly. Let us consider the dd anomaly shown in Figure 5.1.
If the real intention of the programmer was to perform the second computation and the first computation produces no side effect, then the first computation merely represents a waste of processing power. Thus, the said dd anomaly will not lead to program failure. On the other hand, if a statement is missing in between the two statements, then the program can possibly lead to a failure. The programmers must analyze the causes of data flow anomalies and eliminate them.

#### OVERVIEW OF DYNAMIC DATA FLOW TESTING
In the process of writing code, a programmer manipulates variables in order to achieve the desired computational effect. Variable manipulation occurs in several ways, such as initialization of the variable, assignment of a new value to the

<!-- p.148 -->
- DATA FLOW TESTING variable, computing a value of another variable using the value of the variable, and controlling the flow of program execution.
- Rapps and Weyuker [3] convincingly tell us that one should not feel confident that a variable has been assigned the correct value if no test case causes the execution of a path from the assignment to a point where the value of the variable is used. In the above motivation for data flow testing, (i) assignment of a correct value means whether or not a value for the variable has been correctly generated and (ii) use of a variable refers to further generation of values for the same or other variables and/or control of flow. A variable can be used in a predicate, that is, a condition, to choose an appropriate flow of control.
- The above idea gives us an indication of the involvement of certain kinds of program paths in data flow testing. Data flow testing involves selecting entry–exit paths with the objective of covering certain data definition and use patterns, commonly known as data flow testing criteria. Specifically, certain program paths are selected on the basis of data flow testing criteria. Following the general ideas in control flow testing that we discussed in Chapter 4, we give an outline of performing data flow testing in the following:
- Draw a data flow graph from a program.
- Select one or more data flow testing criteria.
- Identify paths in the data flow graph satisfying the selection criteria.
- Derive path predicate expressions from the selected paths and solve those expressions to derive test input.
The reader may recall that the process of deriving a path predicate expression from a path has been explained in Chapter 4. The same idea applies to deriving a path predicate expression from a path obtained from a data flow graph. Therefore, in the rest of this chapter we will explain a procedure for drawing a data flow graph from a program unit, and discuss data flow testing criteria.

#### DATA FLOW GRAPH
In this section, we explain the main ideas in a data flow graph and a method to draw it. In practice, programmers may not draw data flow graphs by hand. Instead, language translators are modified to produce data flow graphs from program units.
A data flow graph is drawn with the objective of identifying data definitions and their uses as motivated in the preceding section. Each occurrence of a data variable is classified as follows:
- Definition: This occurs when a value is moved into the memory location of the variable. Referring to the C function VarTypes() in Figure 5.3, the assignment statement i = x; is an example of definition of the variable i.
- Undefinition or Kill: This occurs when the value and the location become unbound. Referring to the C function VarTypes(), the first
- (iptr = malloc(sizeof(int));

<!-- p.149 -->
- 5.4 DATA FLOW GRAPH int VarTypes(int x, int y){
- int i; int
- *iptr; i
- = x; iptr
- = malloc(sizeof(int));
- *iptr = i + x; if (*iptr > y)
return (x);
else { iptr
- = malloc(sizeof(int));
- *iptr = x + y; return(*iptr);
- }
}
Figure 5.3
- Definition and uses of variables. statement initializes the integer pointer variable iptr and iptr = i + x;
initializes the value of the location pointed to by iptr. The second iptr = malloc(sizeof(int));
statement redefines variable iptr, thereby undefining the location previ- ously pointed to by iptr.
- Use: This occurs when the value is fetched from the memory location of the variable. There are two forms of uses of a variable as explained below.
- Computation use (c-use): This directly affects the computation being performed. In a c-use, a potentially new value of another variable or of the same variable is produced. Referring to the C function VarTypes(), the statement
- *iptr = i + x; gives examples of c-use of variables i and x.
- Predicate use (p-use): This refers to the use of a variable in a predicate controlling the flow of execution. Referring to the C function VarTypes(), the statement if (*iptr > y) ...
gives examples of p-use of variables y and iptr.
- A data flow graph is a directed graph constructed as follows:
- A sequence of definitions and c-uses is associated with each node of the graph.
- A set of p-uses is associated with each edge of the graph.

<!-- p.150 -->
- DATA FLOW TESTING
- The entry node has a definition of each parameter and each nonlocal vari- able which occurs in the subprogram.
- The exit node has an undefinition of each local variable.
Example: We show the data flow graph in Figure 5.4 for the ReturnAverage()
example discussed in Chapter 4, The initial node, node 1, represents initialization of the input vector < value, AS, MIN, MAX > . Node 2 represents the initialization of the four local variables i, ti, tv, and sum in the routine. Next we introduce a
NULL node, node 3, keeping in mind that control will come back to the beginning of the while loop. Node 3 also denotes the fact that program control exits from the while loop at the NULL node. The statement ti++ is represented by node 4.
The predicate associated with edge (3, 4) is the condition part of the while loop, namely, ((ti < AS) && (value[i] != -999))
- Statements tv++ and sum = sum + value[i] are represented by node 5.
Therefore, the condition part of the first if statement forms the predicate associated with edge (4, 5), namely,
- Initialize: value[],
- AS, MIN, MAX
- True i = 0, ti = 0, tv = 0, sum = 0
- True
- NULL
- ((ti < AS) &&
- ~((ti < AS) &&
- (value[i] != −999))
- (value[i] != −999)) ti++
- NULL
- ((value[i] >= MIN) &&
- ~(tv > 0)
- (tv > 0)
- ~((value[i] >= MIN) &&
- (value[i] <= MAX))
- (value[i] <= MAX))
av = (double)
- tv++ av = (double)sum/tv sum = sum + value[i]
- −999
- True
- True
- True
- True i++ return(av)
Figure 5.4
- Data flow graph of ReturnAverage() example.

<!-- p.151 -->
- 5.5 DATA FLOW TERMS ((value[i] >= MIN) && (value[i] <= MAX))
- The statement i++ is represented by node 6. The predicate associated with edge (4, 6) is the negation of the condition part of the if statement, namely, ((value[i] >= MIN) && (value[i] <= MAX)).
- The predicate associated with edge (5, 6) is true because there is an unconditional flow of control from node 5 to node 6. Execution of the while loop terminates when its condition evaluates to false. Therefore, the predicate associated with edge (3, 7) is the negation of the predicate associated with edge (3, 4), namely,
~((ti < AS) && (value[i] != -999))
- It may be noted that there is no computation performed in a NULL node.
Referring to the second if statement, av = (double) −999 is represented by node
8, and av = (double) sum/tv is represented by node 9. Therefore, the predicate associated with edge (7, 9) is (tv > 0),
- and the predicate associated with edge (7, 8) is
~(tv > 0).
- Finally, the return(av) statement is represented by node 10, and the predicate
True is associated with both the edges (7, 8) and (7, 9).

#### DATA FLOW TERMS
A variable defined in a statement is used in another statement which may occur immediately or several statements after the definition. We are interested in finding paths that include pairs of definition and use of variables. In this section, we explain a family of path selection criteria that allow us to select paths with varying strength.
The reader may note that for every feasible path we can generate a test case. In the following, first we explain a few terms, and then we explain a few selection criteria using those terms.
- Global c-use: A c-use of a variable x in node i is said to be a global c-use if x has been defined before in a node other than node i.
- Example: The c-use of variable tv in node 9 is a global c-use since tv has been defined in nodes 2 and 5 (Figure 5.4).
- Definition Clear Path: A path (i −n1 −· · · −nm −j), m ≥0, is called a def- inition clear path (def-clear path) with respect to variable x
- from node i to node j and
- from node i to edge (nm, j)

<!-- p.152 -->
- DATA FLOW TESTING if x has been neither defined nor undefined in nodes n1, . . . ,nm. The reader may note that the definition of a def-clear path is unconcerned about the status of x in nodes i and j. Also, a def-clear path does not preclude loops. Therefore, the path 2-3-4-6-3-4-6-3-4-5, which includes a loop, is a def-clear path.
- Example: The paths 2-3-4-5 and 2-3-4-6 are def-clear paths with respect to variable tv from node 2 to 5 and from node 2 to 6, respectively
- (Figure 5.4).
- Global Definition: A node i has a global definition of a variable x if node i has a definition of x and there is a def-clear path with respect to x from node i to some
- node containing a global c-use or
- edge containing a p-use of variable x. The reader may note that we do not define global p-use of a variable similar to global c-use. This is because every p-use is associated with an edge—and not a node.
- In Table 5.1, we show all the global definitions and global c-uses appearing in the data flow graph of Figure 5.4; def(i) denotes the set of variables which have global definitions in node i. Similarly, c-use(i)
denotes the set of variables which have global c-uses in node i. We show all the predicates and p-uses appearing in the data flow graph of Figure 5.4 in Table 5.2; predicate(i,j) denotes the predicate associated with edge (i, j)
of the data flow graph in Figure 5.4; p-use(i, j) denotes the set of variables which have p-uses on edge (i, j).
- Simple Path: A simple path is a path in which all nodes, except possibly the first and the last, are distinct.
TABLE 5.1
- Def() and c-use() Sets of Nodes in Figure 5.4
Nodes i
- def(i) c-use(i)
- {value, AS, MIN, MAX}
- {}
- {i, ti, tv, sum}
- {}
- {}
- {}
- {ti}
- {ti}
- {tv, sum}
- {tv, i, sum, value}
- {i}
- {i}
- {}
- {}
- {av}
- {}
- {av}
- {sum, tv}
- {}
- {av}

<!-- p.153 -->
- 5.6 DATA FLOW TESTING CRITERIA
TABLE 5.2
- Predicates and p-use() Set of Edges in Figure 5.4
Edges (i, j)
- predicate(i, j) p-use(i, j)
- {} (1, 2)
- True
- {} (2, 3)
- True
- (ti < AS) && (value[i] ! = −999)
- {i, ti, AS, value} (3, 4)
- (value[i] < = MIN) && (value[i] > = MAX)
- {i, MIN, MAX, value} (4, 5)
- ∼((value[i] < = MIN) && (value[i] > = MAX))
- {i, MIN, MAX, value} (4, 6)
- {} (5, 6)
- True
- {} (6, 3)
- True
- ∼((ti < AS) && (value[i] ! = −999))
- {i, ti, AS, value} (3, 7)
- ∼(tv > 0)
- {tv} (7, 8)
- {tv} (7, 9)
- (tv > 0)
- {} (8, 10)
- True
- {} (9, 10)
- True
Example: Paths 2-3-4-5 and 3-4-6-3 are simple paths (Figure 5.4).
- Loop-Free Path: A loop-free path is a path in which all nodes are distinct.
- Complete Path: A complete path is a path from the entry node to the exit node.
- Du-path: A path (n1 −n2 −· · · −nj −nk) is a definition-use path (du-path) with respect to (w.r.t) variable x if node n1 has a global definition of x and either
- node nk has a global c-use of x and (n1 −n2 −· · · −nj −nk) is a def-clear simple path w.r.t. x or
- edge (nj,nk) has a p-use of x and (n1 −n2 −· · · −nj) is a def-clear, loop-free path w.r.t. x.
Example: Considering the global definition and global c-use of variable tv in nodes 2 and 5, respectively, 2-3-4-5 is a du-path.
Example: Considering the global definition and p-use of variable tv in nodes 2 and on edge (7, 9), respectively, 2-3-7-9 is a du-path.

#### DATA FLOW TESTING CRITERIA
In this section, we explain seven types of data flow testing criteria. These criteria are based on two fundamental concepts, namely, definitions and uses—both c-uses and p-uses—of variables.
- All-defs: For each variable x and for each node i such that x has a global definition in node i, select a complete path which includes a def-clear path from node i to

<!-- p.154 -->
- DATA FLOW TESTING
- node j having a global c-use of x or
- edge (j,k) having a p-use of x.
Example: Consider the variable tv, which has global definitions in nodes 2 and
5 (Figure 5.4 and Tables 5.1 and 5.2). First, we consider its global definition in node 2. We find a global c-use of tv in node 5, and there exists a def-clear path
2-3-4-5 from node 2 to node 5. We choose a complete path 1-2-3-4-5 that includes the def-clear path 2-3-4-5 to satisfy the all-defs criterion. We also find p-uses of variable tv on edge (7, 8), and there exists a def-clear path 2-3-7-8
- -10 that includes from node 2 to edge (7, 8). We choose a complete path 1-2-3-7-8 the def-clear path 2-3-7-8 to satisfy the all-defs criterion. Now we consider the definition of tv in node 5. In node 9 there is a global c-use of tv, and in edges (7, 8) and (7, 9) there are p-uses of tv. There is a def-clear path 5-6-3-7-9 from node 5 to node 9. Thus, we choose a complete path 1-2-3-4-5-6-3-7-9
- -10 that includes the def-clear path 5-6-3-7-9 to satisfy the all-defs criterion. The reader may note that the complete path 1-2-3-4-5-6-3-7-9-10 covers the all-defs criterion for variable tv defined in nodes 2 and 5. To satisfy the all-defs criterion, similar paths must be obtained for variables i, ti, and sum.
- All-c-uses: For each variable x and for each node i, such that x has a global definition in node i, select complete paths which include def-clear paths from node i to all nodes j such that there is a global c-use of x in j.
Example: Let us obtain paths to satisfy the all-c-uses criterion with respect to variable ti. We find two global definitions of ti in nodes 2 and 4. Corresponding to the global definition in node 2, there is a global c-use of ti in node 4. However, corresponding to the global definition in node 4, there is no global c-use of ti. From the global definition in node 2, there is a def-clear path to the global c-use in node
4 in the form of 2-3-4. The reader may note that there are four complete paths that include the def-clear path 2-3-4 as follows:
- -5-6-3-7-8-10,
- -5-6-3-7-9-10,
- -6-3-7-8-10, and
- One may choose one or more paths from among the four paths above to satisfy the all-c-uses criterion with respect to variable ti.
- All-p-uses: For each variable x and for each node i such that x has a global definition in node i, select complete paths which include def-clear paths from node i to all edges (j,k) such that there is a p-use of x on edge (j,k).
Example: Let us obtain paths to satisfy the all-p-uses criterion with respect to variable tv. We find two global definitions of tv in nodes 2 and 5. Corresponding to the global definition in node 2, there is a p-use of tv on edges (7, 8) and (7, 9).
There are def-clear paths from node 2 to edges (7, 8) and (7, 9), namely 2-3-7-8 and 2-3-7-9, respectively. Also, there are def-clear paths from node 5 to edges

<!-- p.155 -->
- 5.6 DATA FLOW TESTING CRITERIA (7, 8) and (7, 9), namely, 5-6-3-7-8 and 5-6-3-7-9, respectively. In the following, we identify four complete paths that include the above four def-clear paths:
- -10,
- -10,
- -10, and
- All-p-uses/Some-c-uses: This criterion is identical to the all-p-uses criterion except when a variable x has no p-use. If x has no p-use, then this criterion reduces to the some-c-uses criterion explained below.
- Some-c-uses: For each variable x and for each node i such that x has a global definition in node i, select complete paths which include def-clear paths from node i to some nodes j such that there is a global c-use of x in node j.
Example: Let us obtain paths to satisfy the all-p-uses/some-c-uses criterion with respect to variable i. We find two global definitions of i in nodes 2 and 6. There is no p-use of i in Figure 5.4. Thus, we consider some c-uses of variable i. Corresponding to the global definition of variable i in node 2, there is a global c-use of i in node
6, and there is a def-clear path from node 2 to node 6 in the form of 2-3-4-5-6.
Therefore, to satisfy the all-p-uses/some-c-uses criterion with respect to variable i, we select the complete path 1-2-3-4-5-6
- -3-7-9-10 that includes the def-clear path
- All-c-uses/Some-p-uses: This criterion is identical to the all-c-uses criterion except when a variable x has no global c-use. If x has no global c-use, then this criterion reduces to the some-p-uses criterion explained below.
- Some-p-uses: For each variable x and for each node i such that x has a global definition in node i, select complete paths which include def-clear paths from node i to some edges (j,k) such that there is a p-use of x on edge (j,k).
Example: Let us obtain paths to satisfy the all-c-uses/some-p-uses criterion with respect to variable AS. We find just one global definition of AS in node 1. There is no global c-use of AS in Figure 5.4. Thus, we consider some p-uses of AS.
Corresponding to the global definition of AS in node 1, there are p-uses of AS on edges (3, 7) and (3, 4), and there are def-clear paths from node 1 to those two edges, namely, 1-2-3-7 and 1-2-3-4, respectively. There are many complete paths that include those two def-clear paths. One such example path is given as
- All-uses: This criterion is the conjunction of the all-p-uses criterion and the all-c-uses criterion discussed above.
- All-du-paths: For each variable x and for each node i such that x has a global definition in node i, select complete paths which include all du-paths from node i

<!-- p.156 -->
- DATA FLOW TESTING
- to all nodes j such that there is a global c-use of x in j and
- to all edges (j,k) such that there is a p-use of x on (j,k).
- In Chapter 4, we explained a procedure to generate a test input from an entry–exit program path. There is much similarity between the control flow–based testing and the data flow–based testing. Their difference lies in the ways the two techniques select program paths.

#### COMPARISON OF DATA FLOW TEST SELECTION

#### CRITERIA
Having seen a relatively large number of test selection criteria based on the concepts of data flow and control flow, it is useful to find relationships among them. Given a pair of test selection criteria, we should be able to compare the two. If we cannot compare them, we realize that they are incomparable. Rapps and Weyuker [3]
defined the concept of an includes relationship to find out if, for a given pair of selection criteria, one includes the other. In the following, by a complete path we mean a path from the entry node of a flow graph to one of its exit nodes.

**Definition:**
- Given two test selection criteria c1 and c2, c1 includes c2 if for every def/use graph any set of complete paths of the graph that satisfies c1 also satisfies c2.

**Definition:**
- Given two test selection criteria c1 and c2, c1 strictly includes c2, denoted by c1 →c2, provided c1 includes c2 and for some def/use graph there is a set of complete paths of the graph that satisfies c2 but not c1.
- It is easy to note that the "→" relationship is a transitive relation.
Moreover, given two criteria c1 and c2, it is possible that neither c1 →c2 nor c2 →c1 holds, in which case we call the two criteria incomparable.
Proving the strictly includes relationship or the incomparable relationship between two selection criteria in a programming language with arbitrary semantics may not be possible. Thus, to show the strictly includes relationship between a pair of selection criteria, Rapps and Weyuker [3] have considered a restricted programming language with the following syntax:
- Start statement:

**start**
- Input statement: read x 1, . . . ,x n, where x i, . . . ,n are variables.
y←f (x 1, . . . ,x n), where y, x i, . . . ,n are
- Assignment statement: variables, and f is a function.
- Output statement: print e1, . . . ,en, where e1, . . . ,en are output values.
Unconditional transfer statement:
- goto m, where m is a label. if p(x 1, . . . ,x n), then goto m, where p is a
Conditional transfer statement:
- predicate.
- Halt statement:

**stop**

<!-- p.157 -->
- 5.8 FEASIBLE PATHS AND TEST SELECTION CRITERIA
- All-paths
- All-du-paths
- All-uses
All-c-uses/Some-p-uses
- All-p-uses/Some-c-uses
- All-c-uses
- All-p-uses
- All-defs
- All-branches
- All-statements
- Relationship among DF (data flow) testing criteria. (From ref. 4. © 1988
Figure 5.5
IEEE.)
Frankl and Weyuker [4] have further extended the relationship; what they have proved has been summarized in Figure 5.5. For example, the all-paths selection criterion strictly includes the all-du-paths criterion. Similarly, the all-c-uses/some-p-uses criterion strictly includes the all-defs criterion.
- However, we cannot find a strictly includes relationship between the pair all-c-uses and all-p-uses. Let P c
- x be a set of paths selected by the all-c-uses criterion with respect to a variable x. Now we cannot say with certainty whether or not the path set P c
- x satisfies the all-p-uses criterion with respect to the same variable x.
Similarly, let P p
- x be a set of paths selected by the all-p-uses criterion with respect to the variable x. Now we cannot say with certainty whether or not the path set
P p x satisfies the all-c-uses criterion with respect to the same variable x. Thus, the two criteria all-c-uses and all-p-uses are incomparable.
- Note the relationship between data flow–based test selection criteria and control flow–based test selection criteria, as shown in Figure 5.5. The two control flow–based test selection criteria in Figure 5.5 are all-branches and all-statements.
The all-p-uses criterion strictly includes the all-branches criterion, which implies that one can select more paths from a data flow graph of a program unit than from its control flow graph.

#### FEASIBLE PATHS AND TEST SELECTION CRITERIA
Given a data flow graph, a path is a sequence of nodes and edges. A complete path is a sequence of nodes and edges starting from the initial node of the graph to one of its exit nodes. A complete path is executable if there exists an assignment

<!-- p.158 -->
- DATA FLOW TESTING of values to input variables and global variables such that all the path predicates evaluate to true, thereby making the path executable. Executable paths are also known as feasible paths. If no such assignment of values to input variables and global variables exists, then we call the path infeasible or inexecutable.
- Since we are interested in selecting inputs to execute paths, we must ensure that a test selection criterion picks executable paths. Assume that we want to test a program by selecting paths to satisfy a certain selection criterion C. Let PC be the set of paths selected according to criterion C for a given program unit. As an extreme example, if all the paths in PC are infeasible, then the criterion C has not helped us in any way. For a criterion C to be useful, it must select a set of executable, or feasible, paths. Frankl and Weyuker [4] have modified the definitions of the test selection criteria so that each criterion selects only feasible paths. In other words, we modify the definition of criterion C to obtain a criterion C* which selects only feasible paths, and C* is called a feasible data flow (FDF) testing criterion. As an example, the criterion (All-c-uses)* is an adaptation of All-c-uses such that only feasible paths are selected by (All-c-uses)*, as defined below.
- (All-c-uses)*: For each variable x and for each node i, such that x has a global definition in node i, select feasible complete paths which include def-clear paths from node i to all nodes j such that there is a global c-use of x in j.
- Thus, test selection criteria
- (All-paths)*,
- (All-du-paths)*, (All-uses)*, (All-c-uses/Some-p-uses)*,
- (All-p-uses/Some-c-uses)*,
- (All-c-uses)*,
- (All-puses)*, (All-defs)*, (All-branches)*, and (All-statements)* choose only feasible paths, and, therefore, these are called feasible data flow (FDF) testing criteria.
Frankl and Weyuker [4] have shown that the strictly includes relationships among test selection criteria, as shown in Figure 5.5, do not hold if the selection criteria choose only feasible paths. The new relationship among FDF test selection criteria is summarized in Figure 5.6. Though it is seemingly useful to select only feasible paths, and therefore consider only the FDF test selection criteria, we are faced with the decidability problem. More specifically, it is undecidable to know if a given set of paths is executable. We cannot automate the application of an FDF test selection criterion, if we do not know the executability of the path. On the other hand, a data flow testing criterion may turn out to be inadequate if all its selected paths are infeasible, in which case the criterion is considered to be inadequate. Consequently, a test engineer must make a choice between using an inadequate selection criterion and one that cannot be completely automated.

#### COMPARISON OF TESTING TECHNIQUES
So far we have discussed two major techniques for generating test data from source code, namely control flow–based path selection and data flow–based path selection.
We also explained a few criteria to select paths from a control flow graph and data flow graph of a program. Programmers often randomly select test data based on their own understanding of the code they have written. Therefore, it is natural to

<!-- p.159 -->
- 5.9 COMPARISON OF TESTING TECHNIQUES
- (All-paths)*
- (All-du-paths)*
- (All-branches)*
- (All-uses)*
- (All-statements)* (All-c-uses/Some-p-uses)*
- (All-p-uses/Some-c-uses)* (All-c-uses)*
- (All-defs)*
- (All-p-uses)*
- Relationship among FDF (feasible data flow) testing criteria. (From ref. 4. ©
Figure 5.6
1988 IEEE.)
compare the effectiveness of the three test generation techniques, namely random test selection, test selection based on control flow, and test selection based on data flow. Comparing those techniques does not seem to be an easy task. An acceptable, straightforward way of comparing them is to apply those techniques to the same set of programs with known faults and express their effectiveness in terms of the following two metrics:
- Number of test cases produced
- percentage of known faults detected
- Ntafos [5] has reported on the results of an experiment comparing the effectiveness of three test selection techniques. The experiment involved seven mathematical programs with known faults. For the control flow–based technique, the branch coverage criterion was selected, whereas the all-uses criterion was chosen for data flow testing. Random testing was also applied to the programs. The data flow testing, branch testing, and random testing detected 90%, 85.5%, and
79.5%, respectively, of the known defects. A total of 84 test cases were designed to achieve all-uses coverage, 34 test cases were designed to achieve branch coverage, and 100 test cases were designed in the random testing approach. We interpret the experimental results as follows:
- A programmer can randomly generate a large number of test cases to find most of the faults. However, one will run out of test cases to find some of the remaining faults. Random testing does not look to be ineffective, but

<!-- p.160 -->
- DATA FLOW TESTING
Number of faults detected
- Total number of faults in a program
- Reduce this gap by using a technique
- Random
- Control flow–
- Data flow–
- New testing testing based testing based testing techniques
Figure 5.7
- Limitation of different fault detection techniques. it incurs higher costs than the systematic techniques, namely, the control flow and the data flow techniques.
- Test selection based on branch coverage produces much fewer test cases than the random technique, but achieves nearly the same level of fault detection as the random technique. Thus, there is significant saving in the cost of program testing.
- The all-uses testing criterion gives a programmer a new way to design more test cases and reveal more faults than the branch coverage criterion.
- All these techniques have inherent limitations which prevent them from revealing all faults. Therefore, there is a need to use many different testing techniques and develop new techniques. This idea is depicted in Figure 5.7.
- Our goal is to reduce the gap between the total number of faults present in a program and the faults detected by various test generation techniques.

#### SUMMARY
Flow of data in a program can be visualized by considering the fact that a program unit accepts input data, transforms the input data through a sequence of computations, and, finally, produces the output data. Therefore, one can imagine data values to be flowing from one assignment statement defining a variable to another assignment statement or a predicate where the value is used.
- Three fundamental actions associated with a variable are undefine (u), define (d), and reference (r). A variable is implicitly undefined when it is created without being assigned a value. On the other hand, a variable can be explicitly undefined.
For example, when an opened file is closed, the variable holding the file pointer becomes undefined. We have explained the idea of "states" of a variable, namely, undefined (U ), defined (D), referenced (R), and abnormal (A), by considering the three fundamental actions on a variable. The A state represents the fact that the variable has been accessed in an abnormal manner causing data flow anomaly.

<!-- p.161 -->
- LITERATURE REVIEW
Individual actions on a variable do not cause data flow anomaly. Instead, certain sequences of actions lead to data flow anomaly, and those three sequences of actions are dd, ur, and du. A variable continues to remain in the abnormal state irrespective of subsequent actions once it enters that state. The mere presence of data flow anomaly in a program may not lead to program failure. The programmer must investigate the cause of an anomaly and modify the code to eliminate it. For example, a missing statement in the code might have caused a dd anomaly, in which case the programmer needs to write new code.
- The program path is a fundamental concept in testing. One test case can be generated from one executable path. The number of different paths selected for execution is a measure of the extent of testing performed. Path selection based on statement coverage and branch coverage lead to a small number of paths being chosen for execution. Therefore, there exists a large gap between control flow testing and exhaustive testing. The concept of data flow testing gives us a way to bridge the gap between control flow testing and exhaustive testing.
- The concept of data flow testing gives us new selection criteria for choosing more program paths to test than what we can choose by using the idea of control flow testing. Specifically, the data flow test selection criteria are all-du-paths, all-defs, all-c-uses, all-p-uses, all-uses, all-c-uses/some-p-uses, and all-p-uses/some-c-uses. To compare two selection criteria, the concept of a strictly includes relationship is found to be useful.

#### LITERATURE REVIEW
Osterweil and Fosdick [6] have implemented a system, called DAVE, to analyze
FORTRAN programs and detect ur, dd, and du types of data flow anomalies.
DAVE detects those anomalies by performing a flow graph search for each variable in a given program unit. For programs with subprogram invocations, the system works in a bottom-up manner, that is, the called subprograms are analyzed before analyzing the caller.
- Programmers need to be aware that it is difficult to apply the idea of data flow analysis to all kinds of data structures and program constructs. The analysis of arrays is one such difficulty. Fosdick and Osterweil [1] have noted that problems arise when different elements of the same array are acted upon in different ways, thereby giving rise to different patterns of definition, reference, and undefinition.
Static data flow analysis systems, such as DAVE, do not evaluate index expressions and therefore cannot tell us what array element is being referenced in a given expression. Such systems try to get around this problem by treating an entire array as one single variable, rather than a set of different variables of the same type.
Fosdick and Osterweil have shown that recursive programs pose difficulty in data flow analysis. A programming style that can pose a difficulty in data flow analysis is to pass a single variable as an argument more than once. This is because DAVE assumes that all subprogram parameters are distinct variables.
- Laski and Korel [7] argue that data flow testing bridges the gap between branch testing and all-paths testing. On the one hand, in branch testing, one selects

<!-- p.162 -->
- DATA FLOW TESTING a set of paths to cover all branches of the control flow graph of a program unit;
one needs to select a small number of paths to satisfy the criterion. On the other hand, all-paths testing is the same as exhaustive testing. Data flow testing allows programmers to select many more paths than chosen by branch testing. Essentially, in data flow testing, loops are unfolded to exercise the definition–use pairs.
- Herman [8] had a programmer apply data flow testing to a number of medium-sized program units of about 800 statements. It is interesting to note that faults detected during testing were usually found while attempting to devise test data to satisfy the chosen paths, rather than while examining the test run output. The fact that program faults were found during the process of test design is significant in the sense that system development and selection of tests can simultaneously be done in producing a better quality system.
- The article by Ural [9] presents a method for generating test cases from the specifications of communications protocols given in the Estelle language. The method involves static data flow analysis of specifications. The method is summarized as follows: (i) transform a specification into a graph containing both the control flow and the data flow aspects; (ii) detect data flow anomalies in the specification; and (iii) generate test cases to cover all definition–use pairs.
- The article by Ntafos [10] explains an extended overview of data flow testing strategies in terms of their relative coverage of a program's structure and the number of test cases needed to satisfy each strategy. In addition, the article extends the subsumption hierarchy introduced by Rapps and Weyuker [3] by including
TERn = 1. For details about testing hierarchy levels, denoted by n above and test effectiveness ratio (TER), the reader is referred to the article by Woodward, Hedley, and Hennell [11].
- The concept of selecting program paths based on data flow has been studied in different ways by different researchers, namely, Laski and Korel [7], Ntafos
[5], and Rapps and Weyuker [3]. To facilitate the comparison and simplify the discussion, Clarke, Podgurski, Richardson, and Zeil [12] define all the data flow criteria using a single set of terms. They give a new subsumption hierarchy of the data flow test selection criteria by modifying the subsumption hierarchy of Rapps and Weyuker [7] shown in Figure 5.5.
- Koh and Liu [3] have presented a two-step approach for generating paths that test both the control flow and the data flow in implementations of communication protocols based on the idea of extended finite-state machines. First, select a set of paths to cover a data flow selection criterion. Second, selectively augment the state transitions in the chosen set of paths with state check sequences so that control flow can be ensured and data flow coverage can be preserved. The test design methodology of Sarikaya, Bochmann, and Cerny [14] also generates paths to achieve joint coverage of control flow and data flow in the Estelle specifications of communication protocols.
- Researchers have extended the classical data flow testing approach to the testing of object-oriented programs [15–18]. Harrold and Rothermel [16] have applied the concept of data flow testing to the testing of classes in object-oriented programs. The three levels of testing that they have proposed are intramethod testing, intermethod testing, and intraclass testing. Intermethod testing is the same as data

<!-- p.163 -->
- REFERENCES flow testing performed on a unit in a procedural programming language, such as
C. Intermethod testing is similar to integrating program units in a procedural programming language. Finally, intraclass testing refers to calling the public methods of a class in a random, acceptable sequence.
- The concept of classical data flow testing that is applied to one program unit at a time has been extended to interprocedural data flow testing. The idea of interprocedural data flow has been extensively studied in the literature (see ref. 19 and the bibliography of the article by Harrold and Soffa [20]).
- Often programmers utilize the capability of pointers in the C and C++ languages. Data flow analysis becomes difficult when pointers are passed between procedures. Pande, Landi, and Ryder [21] have defined a term called reaching definitions, which is the set of all points where a value of a variable was last written.
For one level of pointer indirection, they give a polynomial time algorithm for the problem. To develop the algorithm, the authors have introduced the concept of an interprocedural control flow graph, which is a hybrid of the control flow graph and call graph. They prove that the general problem of identifying interprocedural reaching definitions is NP-hard.
- Lemos, Vincenzi, Maldonado, and Masiero [22] have applied the idea of data flow testing to aspect-oriented programs [23]. The concept of aspect-oriented programming was developed to address the difficulty in clearly capturing certain high-level design decisions at the code level. The properties of those design decisions are called aspects, and hence the name aspect-oriented programming. The reason some design decisions are difficult to represent at the code level is that they cross-cut the system's basic functionality [23].
Naturally, an aspect that is difficult to code is likely to be more difficult to test and verify. To this end, the work of Lemos et al. [22] gains significance.
- an aspect-oriented def-use
They
- have proposed the concept of
- (AODU)
graph, based on the idea of a data flow instruction graph [24], and identified new coverage criteria, such as all-exception-independent-uses, all-exceptiondependent-uses, and all-crosscutting-uses. Zhao [25] has applied the idea of data flow testing at a coarse-grain level in aspect-oriented programs. The author extended the concept of class testing studied by Harrold and Rothermel [16].
- The 1990 book Software Testing Techniques by Beizer [26] gives an excellent exposition of the concept of data flow testing.

#### REFERENCES
1. L. D. Fosdick and L. J. Osterweil. Data Flow Analysis in Software Reliability. Computing Surveys,
- September 1976, pp. 305–330.
2. J. C. Huang. Detection of Data Flow Anomaly through Program Instrumentation. IEEE Transactions
- on Software Engineering, May 1979, pp. 226–236.
3. S. Rapps and E. J. Weyuker. Selecting Software Test Data Using Data Flow Information. IEEE
- Transactions on Software Engineering, April 1985, pp. 367–375.
4. P. G. Frankl and E. J. Weyuker. An Applicable Family of Data Flow Testing Criteria. IEEE
- Transactions on Software Engineering, October 1988, pp. 1483–1498.
5. S. C. Ntafos. On Required Element Testing. IEEE Transactions on Software Engineering, November
- 1984, pp. 795–803.

<!-- p.164 -->
- DATA FLOW TESTING
6. L. J. Osterweil and L. D. Fosdick. Dave—A Validation, Error Detection, and Documentation System
- for Fortran Programs. Software—Practice and Experience, October/December 1976, pp. 473–486.
7. J. W. Laski and B. Korel. A Data Flow Oriented Program Testing Strategy. IEEE Transactions on
- Software Engineering, May 1983, pp. 347–354.
8. P. M. Herman. A Data Flow Analysis Approach to Program Testing. Australian Computer Journal,
- November 1976, pp. 92–96.
9. H. Ural. Test Sequence Selection Based on Static Data Flow Analysis. Computer Communications,
- October 1987, pp. 234–242.
10. S. C. Ntafos. A Comparison of Some Structural Testing Strategies. IEEE Transactions on Software
- Engineering, June 1988, pp. 868–874.
11. M. R. Woodward, D. Hedley, and M. A. Hennell. Experience with Path Analysis and Testing of
- Programs. IEEE Transactions on Software Engineering, May 1980, pp. 278–286.
12. L. A. Clarke, A. Podgurski, D. J. Richardson, and S. J. Zeil. A formal Evaluation of Data Flow Path
- Selection Criteria. IEEE Transactions on Software Engineering, November 1989, pp. 1318–1332.
13. L. S. Koh and M. T. Liu. Test Path Selection Based on Effective Domains. In Proceedings of the
- International Conference on Network Protocols, Boston, October 1994, IEEE Press, Piscataway, pp. 64–71.
14. B. Sarikaya, G. v. Bochmann, and E. Cerny. A Test Design Methodology for Protocol Testing.
- IEEE Transactions on Software Engineering, May 1987, pp. 518–531.
15. R. Doong and P. Frankl. The ASTOOT Approach to Testing Object-Oriented Programs. ACM
- Transactions on Software Engineering and Methodology, April 1994, pp. 101–130.
16. M. J. Harrold and G. Rothermel. Performing Data Flow Testing on Classes. In Proceedings of ACM
- SIGSOFT Foundation of Software Engineering, New Orleans, December 1994, ACM Press, New
- York pp. 154–163.
17. D. Kung, J. Gao, P. Hsia, Y. Toyoshima, C. Chen, K.-S. Kim, and Y.-K. Song. Developing an
- Object-Oriented Software Testing and Maintenance Environment. Communications of the ACM ,
- October 1995, pp. 75–86.
18. A. S. Parrish, R. B. Borie, and D. W. Cordes. Automated Flow Graph-Based Testing of
- Object-Oriented Software Modules. Journal of Systems and Software, November 1993, pp.
19. J. M. Barth. A Practical Interprocedural Data Flow Analysis Algorithm. Communications of the
- ACM , September 1978, pp. 724–736.
20. M. J. Harrold and M. L. Sofa. Efficient Computation of Interprocedural Definition-Use Chains.
- ACM Transactions on Programming Languages and Systems, March 1994, pp. 175–204.
21. H. Pande, W. Landi, and B. G. Ryder. Interprocedural Def-Use Associations in C Programs. IEEE
- Transactions on Software Engineering, May 1994, pp. 385–403.
22. O. A. L. Lemos, A. M. R. Vincenzi, J. C. Maldonado, and P. C. Masiero. Control and Data Flow
- Structural Testing Criteria for Aspect-Oriented Programs. Journal of Systems and Software, June
- 2007, pp. 862–882.
23. G. Kiczales, J. Lamping, A. Mendhekar, C. Maeda, C. V. Lopes, J.-M. Loingtier, and J. Irwin.
- Aspect-Oriented Programming. In Proceedings of the European Conference on Object-Oriented
- Programming, LNCS 1241, Finland, June 1997, pp. 220–242.
24. A. M. R. Vincenzi, J. C. Maldonado, W. E. Wong, and M. E. Delamaro. Coverage Testing of Java
- Programs and Components. Science of Computer Programming, April 2005, pp. 211–230.
25. J. Zhao. Data-Flow Based Unit Testing of Aspect-Oriented Programs. In Proceedings of the 27th
- Annual International Computer Software and Applications Conference, Dallas, Texas, IEEE Press,
- Piscataway, 2003, pp. 188–197.
26. B. Beizer. Software Testing Techniques, 2nd ed. Van Nostrand Reinhold, New York, 1990.

**Exercises**
1. Draw a data flow graph for the binsearch() function given in Figure 5.8.
2. Assuming that the input array V [ ] has at least one element in it, find an
- infeasible path in the data flow graph for the binsearch() function.

<!-- p.165 -->
- REFERENCES int binsearch(int X, int V[], int n){
- int low, high, mid; low = 0;
high = n - 1;
while (low <= high) { mid = (low + high)/2;
if (X < V[mid])
high = mid - 1;
else if (X > V[mid])
low = mid + 1;
else return mid;
- } return -1;
}
Figure 5.8
- Binary search routine.
int modifiedbinsearch(int X, int V[], int n){
- int low, high, mid; low = 0;
high = n - 1;
while (low <= high) { mid = (low + high)/2;
if (X < V[mid]) { high = mid - 1;
mid = mid - 1;
- } else if (X > V[mid])
low = mid + 1;
else return mid;
- } return -1;
}
Figure 5.9
- Modified binary search routine.
3. Identify a data flow anomaly in the code given in Figure 5.9.
4. By referring to the data flow graph obtained in exercise 1, find a set of complete
- paths satisfying the all-defs selection criterion with respect to variable mid.
5. By referring to the data flow graph obtained in exercise 1, find a set of complete
- paths satisfying the all-defs selection criterion with respect to variable high.
6. Write a function in C such that the all-uses criterion produces more test cases
- than the all-branches criterion.
7. What is meant by the gap between all-branches testing and all-paths testing
- and how does data flow testing fill the gap?

<!-- p.166 -->
- DATA FLOW TESTING
8. Explain why the presence of data flow anomaly does not imply that execution
- of the program will definitely produce incorrect results.
9. Program anomaly has been defined by considering three operations, namely,
- define (d), reference (r), and undefine (u). The three sequences of operations identified to be program anomaly are dd, du, and ur. Explain why the rest of the two-operation sequences are not considered to be program anomaly.
10. Identify some difficulties in identifying data flow anomaly in programs.
