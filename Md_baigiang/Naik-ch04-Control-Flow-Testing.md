# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Chương 4: Control Flow Testing

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 120–143 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.120 -->

#### Control Flow Testing
- He who controls the present, controls the past. He who controls the past, controls the future.
- — George Orwell

#### BASIC IDEA
Two kinds of basic statements in a program unit are assignment statements and conditional statements. An assignment statement is explicitly represented by using an assignment symbol, " = ", such as x = 2*y;, where x and y are variables.
Program conditions are at the core of conditional statements, such as if(), for()
loop, while() loop, and goto. As an example, in if(x! = y), we are testing for the inequality of x and y. In the absence of conditional statements, program instructions are executed in the sequence they appear. The idea of successive execution of instructions gives rise to the concept of control flow in a program unit. Conditional statements alter the default, sequential control flow in a program unit. In fact, even a small number of conditional statements can lead to a complex control flow structure in a program.
- Function calls are a mechanism to provide abstraction in program design.
A call to a program function leads to control entering the called function. Similarly, when the called function executes its return statement, we say that control exits from the function. Though a function can have many return statements, for simplicity, one can restructure the function to have exactly one return. A program unit can be viewed as having a well-defined entry point and a well-defined exit point. The execution of a sequence of instructions from the entry point to the exit point of a program unit is called a program path. There can be a large, even infinite, number of paths in a program unit. Each program path can be characterized by an input and an expected output. A specific input value causes a specific program path to be executed; it is expected that the program path performs the desired computation, thereby producing the expected output value. Therefore, it may seem natural to execute as many program paths as possible. Mere execution of a large number of
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.121 -->
- 4.2 OUTLINE OF CONTROL FLOW TESTING paths, at a higher cost, may not be effective in revealing defects. Ideally, one must strive to execute fewer paths for better effectiveness.
- The concepts of control flow in computer programs [1], program paths [2], and control flow testing [2–8] have been studied for many decades. Tools are being developed to support control flow testing [9]. Such tools identify paths from a program unit based on a user-defined criterion, generate the corresponding input to execute a selected path, and generate program stubs and drivers to execute the test. Control flow testing is a kind of structural testing, which is performed by programmers to test code written by them. The concept is applied to small units of code, such as a function. Test cases for control flow testing are derived from the source code, such as a program unit (e.g., a function or method), rather than from the entire program.
- Structurally, a path is a sequence of statements in a program unit, whereas, semantically, it is an execution instance of the unit. For a given set of input data, the program unit executes a certain path. For another set of input data, the unit may execute a different path. The main idea in control flow testing is to appropriately select a few paths in a program unit and observe whether or not the selected paths produce the expected outcome. By executing a few paths in a program unit, the programmer tries to assess the behavior of the entire program unit.

#### OUTLINE OF CONTROL FLOW TESTING
The overall idea of generating test input data for performing control flow testing has been depicted in Figure 4.1. The activities performed, the intermediate results produced by those activities, and programmer preferences in the test generation process are explained below.
- Inputs: The source code of a program unit and a set of path selection criteria are the inputs to a process for generating test data. In the following, two examples of path selection criteria are given.
- Example. Select paths such that every statement is executed at least once.
- Example. Select paths such that every conditional statement, for example, an if() statement, evaluates to true and false at least once on different occasions. A conditional statement may evaluate to true in one path and false in a second path.
- Generation of a Control Flow Graph: A control flow graph (CFG) is a detailed graphical representation of a program unit. The idea behind draw- ing a CFG is to be able to visualize all the paths in a program unit. The process of drawing a CFG from a program unit will be explained in the following section. If the process of test generation is automated, a compiler can be modified to produce a CFG.

<!-- p.122 -->
- CONTROL FLOW TESTING
- Path selection criteria
- Draw a
- Select
Program
- Control
- Selected control flow paths unit flow graph paths graph
Inputs
- Generate test input data
- Are the selected
- No paths feasible?
- Yes
- Process of generating test input data
- Test input
- Output data
Figure 4.1
- Process of generating test input data for control flow testing.
- Selection of Paths: Paths are selected from the CFG to satisfy the path selec- tion criteria, and it is done by considering the structure of the CFG.
- Generation of Test Input Data: A path can be executed if and only if a certain instance of the inputs to the program unit causes all the conditional statements along the path to evaluate to true or false as dictated by the control flow. Such a path is called a feasible path. Otherwise, the path is said to be infeasible. It is essential to identify certain values of the inputs from a given path for the path to execute.
- Feasibility Test of a Path: The idea behind checking the feasibility of a selected path is to meet the path selection criteria. If some chosen paths are found to be infeasible, then new paths are selected to meet the criteria.

#### CONTROL FLOW GRAPH
A CFG is a graphical representation of a program unit. Three symbols are used to construct a CFG, as shown in Figure 4.2. A rectangle represents a sequential

<!-- p.123 -->
- 4.3 CONTROL FLOW GRAPH
- False
- True
- Computation
- Decision
Sequential computation
- Decision point
- Merge point
Figure 4.2
- Symbols in a CFG.
computation. A maximal sequential computation can be represented either by a single rectangle or by many rectangles, each corresponding to one statement in the source code.
- We label each computation and decision box with a unique integer. The two branches of a decision box are labeled with T and F to represent the true and false evaluations, respectively, of the condition within the box. We will not label a merge node, because one can easily identify the paths in a CFG even without explicitly considering the merge nodes. Moreover, not mentioning the merge nodes in a path will make a path description shorter.
- We consider the openfiles() function shown in Figure 4.3 to illustrate the process of drawing a CFG. The function has three statements: an assignment statement int i = 0;, a conditional statement if(), and a return(i) statement. The reader may note that irrespective of the evaluation of the if(), the function performs the same action, namely, null. In Figure 4.4, we show a high-level representation of
FILE *fptr1, *fptr2, *fptr3; /* These are global variables. */ int openfiles(){
- /*
- This function tries to open files "file1", "file2", and
- "file3" for read access, and returns the number of files successfully opened. The file pointers of the opened files are put in the global variables.
- */ int i = 0;
if(
- ((( fptr1 = fopen("file1", "r")) != NULL) && (i++)
- && (0)) ||
- ((( fptr2 = fopen("file2", "r")) != NULL) && (i++)
- && (0)) ||
- ((( fptr3 = fopen("file3", "r")) != NULL) && (i++)) );
return(i);
}
Figure 4.3
- Function to open three files.

<!-- p.124 -->
- CONTROL FLOW TESTING
Entry point
- i = 0 if()
- T
- F
- Figure 4.4
- High-level CFG representation of openfiles().
Exit point
- return(i)
- The three nodes are numbered 1, 2, and 3.
the control flow in openfiles() with three nodes numbered 1, 2, and 3. The flow graph shows just two paths in openfiles().
- A closer examination of the condition part of the if() statement reveals that there are not only Boolean and relational operators in the condition part, but also assignment statements. Some of their examples are given below:
- Assignment statements: fptr1 = fopen("file1", "r") and i ++
- Relational operator: fptr1! = NULL
- Boolean operators: && and ||
Execution of the assignment statements in the condition part of the if statement depends upon the component conditions. For example, consider the following component condition in the if part:
((( fptr1 = fopen("file1", "r")) != NULL) && (i++) && (0))
The above condition is executed as follows:
- Execute the assignment statement fptr1 = fopen("file1", "r").
- Execute the relational operation fptr1! = NULL.
- If the above relational operator evaluates to false, skip the evaluation of the subsequent condition components (i++) && (0).
- If the relational operator evaluates to true, then first (i) is evaluated to true or false. Irrespective of the outcome of this evaluation, the next statement executed is (i++).
- If (i) has evaluated to true, then the condition (0) is evaluated. Otherwise, evaluation of (0) is skipped.
- In Figure 4.5, we show a detailed CFG for the openfiles() function. The figure illustrates a fact that a CFG can take up a complex structure even for a small program unit.
- We give a Java method, called ReturnAverage(), in Figure 4.6. The method accepts four parameters, namely value, AS, MIN, and MAX, where value is an integer array and AS is the maximum size of the array. The array can hold fewer number of elements than AS; such a scenarion is semantically represented by having the value −999 denoting the end of the array. For example, AS = 15,

<!-- p.125 -->
- 4.4 PATHS IN A CONTROL FLOW GRAPH i = 0 fptr1 = fopen("file1", "r")
fptr2 = fopen("file2", "r")
fptr1 != NULL fptr2 != NULL
- T
- F
- T
- F
- T
- F
- T
- F i i i++ i++ i++ i++
- F
- F
- T
- T fptr3 = fopen("file3", "r")
- T fptr3 != NULL
- F i
- T
- F i++ i++ null null return(i)
Figure 4.5
- Detailed CFG representation of openfiles(). The numbers 1–21 are the nodes.
whereas the 10th element of the array is −999, which means that there are 10 elements—0–9–in the array. MIN and MAX are two integer values that are used to perform certain computations within the method. The method sums up the values of all those elements of the array which fall within the closed range [MIN, MAX], counts their number, and returns their average value. The CFG of the method is shown in Figure 4.7.

#### PATHS IN A CONTROL FLOW GRAPH
We assume that a control flow graph has exactly one entry node and exactly one exit node for the convenience of discussion. Each node is labeled with a unique

<!-- p.126 -->
- CONTROL FLOW TESTING public static double ReturnAverage(int value[],
- int AS, int MIN, int MAX){
- /*
- Function: ReturnAverage
- Computes the average of all those numbers in the input array in the positive range
- [MIN, MAX]. The maximum size of the array is AS. But, the array size could be smaller than AS in which case the end of input is represented by -999.
- */ int i, ti, tv, sum;
double av;
i = 0; ti = 0; tv = 0; sum = 0;
while (ti < AS && value[i] != -999) { ti++;
if (value[i] >= MIN && value[i] <= MAX) { tv++;
sum = sum + value[i];
- } i++;
- } if (tv > 0)
av = (double)sum/tv;
else av = (double) -999;
return (av);
}
Figure 4.6
- Function to compute average of selected integers in an array. This program is an adaptation of "Figure 2. A sample program" in ref. 10. (With permission from the
Australian Computer Society.)
integer value. Also, the two branches of a decision node are appropriately labeled with true (T) or false (F). We are interested in identifying entry–exit paths in a
CFG. A path is represented as a sequence of computation and decision nodes from the entry node to the exit node. We also specify whether control exits a decision node via its true or false branch while including it in a path.
- In Table 4.1, we show a few paths from the control flow graph of Figure 4.7.
The reader may note that we have arbitrarily chosen these paths without applying any path selection criterion. We have unfolded the loop just once in path 3, whereas path 4 unfolds the same loop twice, and these are two distinct paths.

#### PATH SELECTION CRITERIA
A CFG, such as the one shown in Figure 4.7, can have a large number of different paths. One may be tempted to test the execution of each and every path in a program unit. For a program unit with a small number of paths, executing all the paths may

<!-- p.127 -->
- 4.5 PATH SELECTION CRITERIA
- Initialize: value[], AS
- MIN, MAX i = 0, ti = 0, tv = 0, sum =0
- F
- T ti < AS
- F
- T value[i] != −999 ti++
- F
- T tv > 0
- F value[i] >= MIN av = (double)−999
- av = (double)sum/tv
- T
- F value[i] <= MAX
- T tv++ sum = sum + value[i]
return(av)
i++
Figure 4.7
- A CFG representation of ReturnAverage(). Numbers 1–13 are the nodes.
TABLE 4.1
- Examples of Path in CFG of Figure 4.7
Path 1
- 1-2-3(F)-10(T)-12-13
Path 2
- 1-2-3(F)-10(F)-11-13
Path 3
- 1-2-3(T)-4(T)-5-6(T)-7(T)-8-9-3(F)-10(T)-12-13
Path 4
- 1-2-3(T)-4(T)-5-6(T)-7(T)-8-9-3(T)-4(T)-5-6(T)-7(T)-8-9-3(F)-10(T)-12-13

<!-- p.128 -->
- CONTROL FLOW TESTING be desirable and achievable as well. On the other hand, for a program unit with a large number of paths, executing every distinct path may not be practical. Thus, it is more productive for programmers to select a small number of program paths in an effort to reveal defects in the code. Given the set of all paths, one is faced with a question "What paths do I select for testing?" The concept of path selection criteria is useful is answering the above question. In the following, we state the advantages of selecting paths based on defined criteria:
- All program constructs are exercised at least once. The programmer needs to observe the outcome of executing each program construct, for example, statements, Boolean conditions, and returns.
- We do not generate test inputs which execute the same path repeatedly.
- Executing the same path several times is a waste of resources. However, if each execution of a program path potentially updates the state of the system, for example, the database state, then multiple executions of the same path may not be identical.
- We know the program features that have been tested and those not tested.
- For example, we may execute an if statement only once so that it evaluates to true. If we do not execute it once again for its false evaluation, we are, at least, aware that we have not observed the outcome of the program with a false evaluation of the if statement.
Now we explain the following well-known path selection criteria:
- Select all paths.
- Select paths to achieve complete statement coverage.
- Select paths to achieve complete branch coverage.
- Select paths to achieve predicate coverage.

#### All-Path Coverage Criterion
If all the paths in a CFG are selected, then one can detect all faults, except those due to missing path errors. However, a program may contain a large number of paths, or even an infinite number of paths. The small, loop-free openfiles() function shown in Figure 4.3 contains more than 25 paths. One does not know whether or not a path is feasible at the time of selecting paths, though only eight of all those paths are feasible. If one selects all possible paths in a program, then we say that the all-path selection criterion has been satisfied.
- Let us consider the example of the openfiles() function. This function tries to open the three files file1, file2, and file3. The function returns an integer representing the number of files it has successfully opened. A file is said to be successfully opened with "read" access if the file exists. The existence of a file is either "yes"
or "no." Thus, the input domain of the function consists of eight combinations of the existence of the three files, as shown in Table 4.2.
- We can trace a path in the CFG of Figure 4.5 for each input, that is, each row of Table 4.2. Ideally, we identify test inputs to execute a certain path in a

<!-- p.129 -->
- 4.5 PATH SELECTION CRITERIA
TABLE 4.2
- Input Domain of openfiles()
Existence of file1 Existence of file2
- Existence of file3
- No
- No
- No
- No
- No
- Yes
- No
- Yes
- No
- No
- Yes
- Yes
- Yes
- No
- No
- Yes
- No
- Yes
- Yes
- Yes
- No
- Yes
- Yes
- Yes
TABLE 4.3
- Inputs and Paths in openfiles()
Input
- Path
- 1-2-3(F)-8-9(F)-14-15(F)-19-21
< No, No, No >
- 1-2-3(T)-4(F)-6-8-9(F)-14-15(F)-19-21
< Yes, No, No >
- 1-2-3(T)-4(F)-6-8-9(T)-10(T)-11-13(F)-14-15(T)-16(T)-18-20-21
< Yes, Yes, Yes > program; this will be explained later in this chapter. We give three examples of the paths executed by the test inputs (Table 4.3). In this manner, we can identify eight possible paths in Figure 4.5. The all-paths selection criterion is desirable since it can detect faults; however, it is difficult to achieve in practice.

#### Statement Coverage Criterion
Statement coverage refers to executing individual program statements and observing the outcome. We say that 100% statement coverage has been achieved if all the statements have been executed at least once. Complete statement coverage is the weakest coverage criterion in program testing. Any test suite that achieves less than statement coverage for new software is considered to be unacceptable.
- All program statements are represented in some form in a CFG. Referring to the ReturnAverage() method in Figure 4.6 and its CFG in Figure 4.7, the four assignment statements i
- = 0;
ti
- = 0;
tv
- = 0;
sum = 0;
have been represented by node 2. The while statement has been represented as a loop, where the loop control condition (ti < AS && value[i] != -999)

<!-- p.130 -->
- CONTROL FLOW TESTING has been represented by nodes 3 and 4. Thus, covering a statement in a program means visiting one or more nodes representing the statement, more precisely, selecting a feasible entry–exit path that includes the corresponding nodes. Since a single entry–exit path includes many nodes, we need to select just a few paths to cover all the nodes of a CFG. Therefore, the basic problem is to select a few feasible paths to cover all the nodes of a CFG in order to achieve the complete statement coverage criterion. We follow these rules while selecting paths:
- Select short paths.
- Select paths of increasingly longer length. Unfold a loop several times if there is a need.
- Select arbitrarily long, "complex" paths.
One can select the two paths shown in Figure 4.4 to achieve complete statement coverage.

#### Branch Coverage Criterion
Syntactically, a branch is an outgoing edge from a node. All the rectangle nodes have at most one outgoing branch (edge). The exit node of a CFG does not have an outgoing branch. All the diamond nodes have two outgoing branches. Covering a branch means selecting a path that includes the branch. Complete branch coverage means selecting a number of paths such that every branch is included in at least one path.
- In a preceding discussion, we showed that one can select two paths, SCPath 1 and SCPath 2 in Table 4.4, to achieve complete statement coverage. These two paths cover all the nodes (statements) and most of the branches of the CFG shown in Figure 4.7. The branches which are not covered by these two paths have been highlighted by bold dashed lines in Figure 4.8. These uncovered branches correspond to the three independent conditions value[i] != -999 value[i] >= MIN value[i] <= MAX evaluating to false. This means that as a programmer we have not observed the outcome of the program execution as a result of the conditions evaluating to false.
Thus, complete branch coverage means selecting enough number of paths such that every condition evaluates to true at least once and to false at least once.
- We need to select more paths to cover the branches highlighted by the bold dashed lines in Figure 4.8. A set of paths for complete branch coverage is given in Table 4.5.
TABLE 4.4
- Paths for Statement Coverage of CFG of Figure 4.7
SCPath 1
- 1-2-3(F)-10(F)-11-13
SCPath 2
- 1-2-3(T)-4(T)-5-6(T)-7(T)-8-9-3(F)-10(T)-12-13

<!-- p.131 -->
- 4.5 PATH SELECTION CRITERIA
- Initialize: value[], AS
- MIN, MAX i = 0, ti = 0, tv = 0, sum = 0
- F
- T ti < AS
- F
- T value[i] != −999 ti++
- F
- T tv > 0
- F value[i] >= MIN av = (double)−999
- av = (double)sum/tv
- T
- F value[i] <= MAX
- T tv++ sum = sum + value[i]
return(av)
i++
Figure 4.8
- Dashed arrows represent the branches not covered by statement covering in Table 4.4.
TABLE 4.5
- Paths for Branch Coverage of CFG of Figure 4.7
BCPath 1
- 1-2-3(F)-10(F)-11-13
BCPath 2
- 1-2-3(T)-4(T)-5-6(T)-7(T)-8-9-3(F)-10(T)-12-13
BCPath 3
- 1-2-3(T)-4(F)-10(F)-11-13
BCPath 4
- 1-2-3(T)-4(T)-5-6(F)-9-3(F)-10(F)-11-13
BCPath 5
- 1-2-3(T)-4(T)-5-6(T)-7(F)-9-3(F)-10(F)-11-13

<!-- p.132 -->
- CONTROL FLOW TESTING

#### Predicate Coverage Criterion
We refer to the partial CFG of Figure 4.9a to explain the concept of predicate coverage. OB1, OB2, OB3, and OB are four Boolean variables. The program computes the values of the individual variables OB1, OB2, and OB3— details of their computation are irrelevant to our discussion and have been omitted. Next, OB is computed as shown in the CFG. The CFG checks the value of OB and executes either OBlock1 or OBlock2 depending on whether OB evaluates to true or false, respectively.
- We need to design just two test cases to achieve both statement coverage and branch coverage. We select inputs such that the four Boolean conditions in
Figure 4.9a evaluate to the values shown in Table 4.6. The reader may note that we have shown just one way of forcing OB to true. If we select inputs so that these two cases hold, then we do not observe the effect of the computations taking place in nodes 2 and 3. There may be faults in the computation parts of nodes 2 and 3 such that OB2 and OB3 always evaluate to false.
- Compute OB1
- Compute AB1
- Compute OB2
- Compute AB2
- Compute OB3
- Compute AB3
- OB = OB1 || OB2 || OB3
- AB = AB1 && AB2 && AB3
- T
- F
- T
- F if(OB)
if(AB)
OBlock1
- OBlock2
- ABlock1
- ABlock2
- (a)
- (b)
- Partial CFG with (a) OR operation and (b) AND operation.
Figure 4.9

<!-- p.133 -->
- 4.6 GENERATING TEST INPUT
TABLE 4.6
- Two Cases for Complete Statement and Branch Coverage of CFG of Figure 4.9a
Cases
- OB1
- OB2
- OB3
- OB
- T
- F
- F
- T
- F
- F
- F
- F
- Therefore, there is a need to design test cases such that a path is executed under all possible conditions. The False branch of node 5 (Figure 4.9a) is executed under exactly one condition, namely, when OB1 = False, OB2 = False, and OB3 =
False, whereas the true branch executes under seven conditions. If all possible combinations of truth values of the conditions affecting a selected path have been explored under some tests, then we say that predicate coverage has been achieved.
Therefore, the path taking the true branch of node 5 in Figure 4.9a must be executed for all seven possible combinations of truth values of OB1, OB2, and OB3 which result in OB = True.
- A similar situation holds for the partial CFG shown in Figure 4.9b, where
AB1, AB2, AB3, and AB are Boolean variables.

#### GENERATING TEST INPUT
In Section 4.5 we explained the concept of path selection criteria to cover certain aspects of a program with a set of paths. The program aspects we considered were all statements, true and false evaluations of each condition, and combinations of conditions affecting execution of a path. Now, having identified a path, the question is how to select input values such that when the program is executed with the selected inputs, the chosen paths get executed. In other words, we need to identify inputs to force the executions of the paths. In the following, we define a few terms and give an example of generating test inputs for a selected path.
- 1. Input Vector: An input vector is a collection of all data entities read by the routine whose values must be fixed prior to entering the routine. Members of an input vector of a routine can take different forms as listed below:
- Input arguments to a routine
- Global variables and constants
- Files
- Contents of registers in assembly language programming
- Network connections
- Timers
- A file is a complex input element. In one case, mere existence of a file can be considered as an input, whereas in another case, contents of the file are considered

<!-- p.134 -->
- CONTROL FLOW TESTING to be inputs. Thus, the idea of an input vector is more general than the concept of input arguments of a function.
Example.
- An input vector for openfiles() (Figure 4.3) consists of individual presence or absence of the files file1, file2, and file3.
Example.
- The input vector of the ReturnAverage() method shown in Figure 4.6 is < value [], AS, MIN, MAX > .
- 2. Predicate: A predicate is a logical function evaluated at a decision point.
Example.
- The construct ti < AS is the predicate in decision node 3 of Figure 4.7.
Example.
- The construct OB is the predicate in decision node 5 of Figure 4.9.
- 3. Path Predicate: A path predicate is the set of predicates associated with a path.
- The path in Figure 4.10 indicates that nodes 3, 4, 6, 7, and 10 are decision nodes. The predicate associated with node 3 appears twice in the path; in the first instance it evaluates to true and in the second instance it evaluates to false. The path predicate associated with the path under consideration is shown in
Figure 4.11.
- We also specify the intended evaluation of the component predicates as found in the path specification. For instance, we specify that value[i] ! = −999 must evaluate to true in the path predicate shown in Figure 4.11. We keep this additional information for the following two reasons:
- In the absence of this additional information denoting the intended evalu- ation of a predicate, we will have no way to distinguish between the two instances of the predicate ti < AS, namely 3(T) and 3(F), associated with node 3.
1-2-3(T)-4(T)-5-6(T)-7(T)-8-9-3(F)-10(T)-12-13
Figure 4.10
- Example of a path from Figure 4.7.
- ≡True ti < AS
- ≡True value[i] != -999
- ≡True value[i] >= MIN
- ≡True value[i] <= MAX
- ≡False ti < AS
- ≡True tv > 0
Figure 4.11
- Path predicate for path in Figure 4.10.

<!-- p.135 -->
- 4.6 GENERATING TEST INPUT
- We must know whether the individual component predicates of a path predicate evaluate to true or false in order to generate path forcing inputs.
- 4. Predicate Interpretation: The path predicate shown in Figure 4.11 is composed of elements of the input vector < value[], AS, MIN, MAX >, a vector of local variables < i, ti, tv >, and the constant −999. The local variables are not visible outside a function but are used to
- hold intermediate results,
- point to array elements, and
- control loop iterations.
In other words, they play no roles in selecting inputs that force the paths to execute.
Therefore, we can easily substitute all the local variables in a predicate with the elements of the input vector by using the idea of symbolic substitution. Let us consider the method shown in Figure 4.12. The input vector for the method in
Figure 4.12 is given by < x1, x2 > . The method defines a local variable y and also uses the constants 7 and 0.
- The predicate x1 + y >= 0 can be rewritten as x1 + x2 + 7 >= 0 by symbolically substituting y with x 2 + 7. The rewritten predicate x1 + x2 + 7 >= 0 has been expressed solely in terms of the input vector < x1,x2 > and the constant vector < 0,7 > . Thus, predicate interpretation is defined as the process of symbolically substituting operations along a path in order to express the predicates solely in terms of the input vector and a constant vector.
- In a CFG, there may be several different paths leading up to a decision point from the initial node, with each path doing different computations. Therefore, a predicate may have different interpretations depending on how control reaches the predicate under consideration.
public static int SymSub(int x1, int x2){ int y;
y = x2 + 7;
if (x1 + y >= 0)
- return (x2 + y);
else return (x2 - y);
}
Figure 4.12
- Method in Java to explain symbolic substitution [11].

<!-- p.136 -->
- CONTROL FLOW TESTING
- 5. Path Predicate Expression: An interpreted path predicate is called a path predicate expression. A path predicate expression has the following properties:
- It is void of local variables and is solely composed of elements of the input vector and possibly a vector of constants.
- It is a set of constraints constructed from the elements of the input vector and possibly a vector of constants.
- Path forcing input values can be generated by solving the set of constraints in a path predicate expression.
- If the set of constraints cannot be solved, there exist no input which can cause the selected path to execute. In other words, the selected path is said to be infeasible.
- An infeasible path does not imply that one or more components of a path predicate expression are unsatisfiable. It simply means that the total combi- nation of all the components in a path predicate expression is unsatisfiable.
- Infeasibility of a path predicate expression suggests that one considers other paths in an effort to meet a chosen path selection criterion.
Example.
- Consider the path shown in Figure 4.10 from the CFG of Figure 4.7.
Table 4.7 shows the nodes of the path in column 1, the corresponding description of each node in column 2, and the interpretation of each node in column 3. The
TABLE 4.7
- Interpretation of Path Predicate of Path in Figure 4.10.
Node
- Node Description
- Interpreted Description
- Input vector:
- < value[], AS, MIN, MAX > i = 0, ti = 0, tv = 0, sum = 0
3(T)
- ti < AS
- 0 < AS value[i]! = −999 value[0]! = −999
4(T)
- ti++ ti = 0 + 1 = 1 value[i] > = MIN value[0] > = MIN
6(T)
- value[i] < = MAX value[0] < = MAX
7(T)
- tv++ tv = 0 + 1 = 1 sum = sum + value[i]
sum = 0 + value[0]
- = value[0] i++ i = 0 + 1 = 1
3(F)
- ti < AS
- 1 < AS
10(T)
- tv > 0
- 1 > 0 av = (double) sum/tv av = (double) value[0]/1 return(av)
return(value[0])
Note: The bold entries in column 1 denote interpreted predicates.

<!-- p.137 -->
- 4.6 GENERATING TEST INPUT intended evaluation of each interpreted predicate can be found in column 1 of the same row.
- We show the path predicate expression of the path under consideration in Figure 4.13 for the sake of clarity. The rows of Figure 4.13 have been obtained from Table 4.11 by combining each interpreted predicate in column 3 with its intended evaluation in column 1. Now the reader may compare Figures 4.11 and 4.13 to note that the predicates in Figure 4.13 are interpretations of the corresponding predicates in Figure 4.11.
Example.
- We show in Figure 4.14 an infeasible path appearing in the CFG of
Figure 4.7. The path predicate and its interpretation are shown in Table 4.8, and the path predicate expression is shown in Figure 4.15. The path predicate expression is unsolvable because the constraint 0 > 0 ≡True is unsatisfiable. Therefore, the path shown in Figure 4.14 is an infeasible path.
- ≡True
- 0 < AS
- ........ (1)
- ≡True value[0] != -999
- ........ (2)
- ≡True value[0] >= MIN
- ........ (3)
- ≡True value[0] <= MAX
- ........ (4)
- ≡False
- 1 < AS
- ........ (5)
- ≡True
- 1 > 0
- ........ (6)
Figure 4.13
- Path predicate expression for path in Figure 4.10.
1-2-3(T)-4(F)-10(T)-12-13.
Figure 4.14
- Another example path from Figure 4.7.
TABLE 4.8
- Interpretation of Path Predicate of Path in Figure 4.14.
Node
- Node Description
- Interpreted Description
- Input vector:
- < value[], AS, MIN, MAX > i = 0, ti = 0, tv = 0, sum = 0
3(T)
- ti < AS
- 0 < AS value[i]! = −999 value[0]! = −999
4(F)
10(T)
- tv > 0
- 0 > 0 av = (double)sum/tv av = (double)value[0]/0 return(av)
return((double) value[0]/0)
Note: The bold entries in column 1 denote interpreted predicates.

<!-- p.138 -->
- CONTROL FLOW TESTING
- ≡True
- 0 < AS
- ........ (1)
- ≡True value[0] != -999
- ........ (2)
- ≡True
- 0 > 0
- ........ (3)
Figure 4.15
- Path predicate expression for path in Figure 4.14.
- AS
- = 1
- MIN
- = 25
- MAX
- = 35 value[0]
- = 30
Figure 4.16
- Input data satisfying constraints of Figure 4.13.
- 6. Generating Input Data from Path Predicate Expression: We must solve the corresponding path predicate expression in order to generate input data which can force a program to execute a selected path. Let us consider the path predicate expression shown in Figure 4.13. We observe that constraint 1 is always satisfied.
Constraints 1 and 5 must be solved together to obtain AS = 1. Similarly, constraints
2, 3, and 4 must be solved together. We note that MIN < = value[0] < = MAX and value[0]! = −999. Therefore, we have many choices to select values of MIN,
MAX, and value[0]. An instance of the solutions of the constraints of Figure 4.13 is shown in Figure 4.16.

#### EXAMPLES OF TEST DATA SELECTION
We give examples of selected test data to achieve complete statement and branch coverage. We show four sets of test data in Table 4.9. The first two data sets cover all statements of the CFG in Figure 4.7. However, we need all four sets of test data for complete branch coverage.
- If we execute the method ReturnAverage shown in Figure 4.6 with the four sets of test input data shown in Figure 4.9, then each statement of the method is executed at least once, and every Boolean condition evaluates once to true and
TABLE 4.9
- Test Data for Statement and Branch Coverage
- Input Vector
Test Data Set
- AS
- MIN
- MAX value[]
- [10]
- [ −999]
- [4]
- [25]

<!-- p.139 -->
- 4.8 CONTAINING INFEASIBLE PATHS once to false. We have thoroughly tested the method in the sense of complete branch coverage. However, it is possible to introduce simple faults in the method which can go undetected when the method with the above four sets of test data is executed. Two examples of fault insertion are given below.
Example.
- We replace the correct statement av = (double) sum/tv;
- with a faulty statement av = (double) sum/ti;
- in the method. Here the fault is that the method computes the average of the total number of inputs, denoted by ti, rather than the total number of valid inputs, denoted by tv.
Example.
- We replace the correct statement sum = sum + value[i];
- with a faulty statement sum = value[i];
- in the method. Here the fault is that the method no more computes the sum of all the valid inputs in the array. In spite of the fault, the first set of test data produce the correct result due to coincidental correctness.
- The above two examples of faults lead us to the following conclusions:
- One must generate test data to satisfy certain selection criteria, because those selection criteria identify the aspects of a program that we want to cover.
- Additional tests, which are much longer than the simple tests generated to meet coverage criteria, must be generated after the coverage criteria have been met.
- Given a set of test data for a program, we can inject faults into the program which go undetected by those test cases.

#### CONTAINING INFEASIBLE PATHS
Woodward, Hedley, and Hennell [12] have identified some practical problems in applying the idea of path testing. First, a CFG may contain a very large number of paths; therefore, the immediate challenge is to decide which paths to select to derive test cases. Second, it may not be feasible to execute many of the selected paths. Thus, it is useful to apply a path selection strategy: First, select as many short paths as feasible; next choose longer paths to achieve better coverage of statements, branches, and predicates. A large number of infeasible paths in a CFG complicate the process of test selection. To simplify path-based unit testing, it is

<!-- p.140 -->
- CONTROL FLOW TESTING useful to reduce the number of infeasible paths in a program unit through language design, program design, and program transformation. Brown and Nelson [13] have demonstrated the possibility of writing code with no infeasible paths.
- Bertolino and Marre [14] have given an algorithm to generate a set of paths, to cover all the branchs of a CFG, to reduce the number of infeasible paths in the chosen set. Their algorithm is based on the idea of a reduced flow graph, called a ddgraph. The algorithm uses the concepts of dominance and implications among the arcs of a ddgraph.
- Yates and Malevris [15] have suggested a strategy to reduce the number of infeasible paths in a set of paths to achieve branch coverage. They suggest selecting a path cover, that is, a set of paths, whose constituent paths each involve a minimum number of predicates. On the contrary, if a path involves a large number of predicates, it is less likely that all the predicates simultaneously hold, thereby making the path infeasible. They have statistically demonstrated the efficacy of the strategy.
- McCabe's [16] cyclomatic complexity measure (Table 3.3) gives an interesting graph-theoretic interpretation of a program flow graph. If we consider cyclomatic complexity measures as paths in a flow graph, it is likely that a few infeasible paths will be constructed. The above discussion leads us to conclude that though the idea of statement coverage and branch coverage appear simple and straightforward, it is not easy to fully achieve those coverage criteria even for small programs.

#### SUMMARY
The notion of a path in a program unit is a fundamental concept. Assuming that a program unit is a function, a path is an executable sequence of instructions from the start of execution of the function to a return statement in the function. If there is no branching condition in a program unit, then there is just one path in the function. Generally, there are many branching conditions in a program unit, and thus there are numerous paths. One path differs from another path by at least one instruction. A path may contain one or more loops, but, ultimately, a path is expected to terminate its execution. Therefore, a path is of finite length in terms of number of instructions it executes. One can have a graphical representation of a program unit, called a control flow graph, to capture the concept of control flow in the program unit.
- Each path corresponds to a distinct behavior of the program unit, and therefore we need to test each path with at least one test case. If there are a large number of paths in a program, a programmer may not have enough time to test all the paths.
Therefore, there is a need to select a few paths by using some path selection criteria.
A path selection criterion allows us to select a few paths to achieve a certain kind of coverage of program units. Some well-known coverage metrics are statement coverage, branch coverage, and predicate coverage. A certain number of paths are chosen from the CFG to achieve a desired degree of coverage of a program unit. At an abstract level, each path is composed of a sequence of predicates and assignment (computation) statements. The predicates can be functions of local variables, global

<!-- p.141 -->
- LITERATURE REVIEW variables, and constants, and those are called path predicates. All the predicates along the path must evaluate to true when control reaches the predicates for a path to be executable. One must select inputs, called path forcing inputs, such that the path predicates evaluate to true in order to be able to execute the path. The process of selecting path forcing inputs involves transforming the path predicates into a form that is void of local variables. Such a form of path predicates is called a path predicate expression. A path predicate expression is solely composed of the input vector and possibly a vector of constants. One can generate values of the input vector, which is considered as a test case, to exercise a path by solving the corresponding path predicate expression. Tools are being designed for generating test inputs from program units.
- If a program unit makes function calls, it is possible that the path predicates are functions of the values returned by those functions. In such a case, it may be difficult to solve a path predicate expression to generate test cases. Path testing is more applicable to lower level program units than to upper level program units containing many function calls.

#### LITERATURE REVIEW
Clarke [3] describes an automated system to generate test data from FORTRAN programs. The system is based on the idea of selecting program paths, identifying path conditions, and solving those conditions to generate inputs. When the program is executed with the selected inputs, the corresponding paths are executed.
Automatically generating test inputs is a difficult task. The general problem of test generation from source code is an unsolvable problem. To mitigate the problem, there have been suggestions to select paths in certain ways. For example, select paths that execute loops for a restricted number of times. Similarly, select paths that are restricted to a maximum statement count. This is because longer paths are likely to have more predicates and are likely to be more complex. The system generates test inputs for paths that can be described by a set of linear path constraints.
- The students are encouraged to read the tutorial by J. C. Huang entitled "An
Approach to Program Testing," ACM Computing Surveys, Vol. 8, No. 3, September
1975, pp. 113–128. This article discusses a method for determining path conditions to enable achievement of branch coverage. It introduces the reader to the predicate calculus notation for expressing path conditions.
- Ramamoorthy, Ho, and Chen [7] discuss the usefulness of symbolic substitution in generating path predicates for testing a path. Array referencing is a major problem in symbolic substitution because index values may not be known during symbolic execution. References to arrays are recorded in a table while performing symbolic execution, and ambiguities are resolved when test input are generated to evaluate the subscript expressions. Another major problem is determination of the number of times to execute a loop.
- Considering that symbolic execution requires complex algebraic manipulations, Korel [17] suggested an alternative idea based on actual execution of the program under test, function minimization methods, and data flow analysis. Test

<!-- p.142 -->
- CONTROL FLOW TESTING data are gathered for the program using concrete values of the input variables.
A program's control flow is monitored while executing the program. If an execution, that is, a program path, is an undesirable one, then function minimization algorithms are used to locate the values of input variables which caused the undesirable path to be executed. In this approach, values of array indexes and pointers are known at each step of program execution. Thus, this approach helps us in overcoming the difficulties in handling arrays and pointers.
- An excellent book on path-based program testing is Software Testing Techniques by Beizer [5]. The reader can find a more through treatment of the subject in the said book.
- The test tool from ParaSoft [9] allows programmers to perform flow-based testing of program units written in C, C++, and Java. If a program unit under test calls another program unit, the tool generates a stub replacing the called unit. If a programmer wants to control what return values are used, he or she can create a stub table specifying the input–outcome mapping.

#### REFERENCES
1. F. E. Allen and J. Cocke. Graph Theoretic Constructs for Program Control Flow Analysis, Technical
- Report RC3923. IBM T. J. Watson Research Center, New York, 1972.
2. J. B. Goodenough and S. L. Gerhart. Toward a Theory of Test data Selection. IEEE Transactions
- on Software Engineering, June 1975, pp. 26–37.
3. L. A. Clarke. A System to Generate Test Data and Symbolically Execute Programs. IEEE Trans-
- actions on Software Engineering, September 1976, pp. 215–222.
4. W. E. Howden. Reliability of the Path Analysis Testing Strategy. IEEE Transactions on Software
- Engineering, September 1976, pp. 38–45.
5. B. Beizer. Software Testing Techniques, 2nd ed. Van Nostrand Reinhold, New York, 1990.
6. G. J. Myers. The Art of Software Testing. Wiley, New York, 1979.
7. C. V. Ramamoorthy, S. F. Ho, and W. T. Chen. On the Automated Generation of Program Test
- Data. IEEE Transactions on Software Engineering, December 1976, pp. 293–300.
8. H. Zhu, P. A. V. Hall, and J. H. R. May. Software Unit Test Coverage and Adequacy. ACM
- Computing Surveys, December 1997, pp. 366–427.
9. Parasoft Corporation, available: http://www.parasoft.com/. Parasoft Application Development Qual-
- ity Solution, 1996-2008.
10. P. M. Herman. A Data Flow Analysis Approach to Program Testing. Australian Computer Journal,
- November 1976, pp. 92–96.
11. J. C. King. Symbolic Execution and Program Testing. Communications of the ACM , July 1976,
- pp. 385–394.
12. M. R. Woodward, D. Hedley, and M. A. Hennell. Experience with Path Analysis and Testing of
- Programs. IEEE Transactions on Software Engineering, May 1980, pp. 278–286.
13. J. R. Brown and E. C. Nelson. Functional programming, TRW Defence and Space Systems Group
- for Rome Air Development Center, Technical Report on Contract F30602-76-C-0315, July 1977.
14. A. Bertolino and M. Marre. Automatic Generation of Path Covers Based on the Control Flow
- Analysis of Computer Programs. IEEE Transactions on Software Engineering, December 1994, pp. 885–899.
15. D. F. Yates and N. Malevris. Reducing the Effects of Infeasible Paths in Branch Testing. ACM
- SIGSOFT Software Engineering Notes, December 1989, pp. 48–54.
16. T. J. McCabe. A complexity Measure. IEEE Transactions on Software Engineering, December
- 1976, pp. 308–320.
17. B. Korel. Automated Software Test Data Generation. IEEE Transactions on Software Engineering,
- August 1990, pp. 870–879.

<!-- p.143 -->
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
Figure 4.17
- Binary search routine.

**Exercises**
You are given the binary search routine in C shown in Figure 4.17. The input array
V is assumed to be sorted in ascending order, n is the array size, and you want to find the index of an element X in the array. If X is not found in the array, the routine is supposed to return −1.
- The first eight questions refer to the binary search() function.
1. Draw a CFG for binsearch().
2. From the CFG, identify a set of entry–exit paths to satisfy the complete state-
- ment coverage criterion.
3. Identify additional paths, if necessary, to satisfy the complete branch coverage
- criterion.
4. For each path identified above, derive their path predicate expressions.
5. Solve the path predicate expressions to generate test input and compute the
- corresponding expected outcomes.
6. Are all the selected paths feasible? If not, select and show that a path is
- infeasible, if it exists.
7. Can you introduce two faults in the routine so that these go undetected by your
- test cases designed for complete branch coverage?
8. Suggest a general way to detect the kinds of faults introduced in the previous
- step.
9. What are the limitations of control flow–based testing?
10. Show that branch coverage includes statement coverage.
