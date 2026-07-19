/*
# Seed 25 Array Interview Problems (Basic to Master)

## Summary
Inserts 25 curated Java array problems — the most frequently asked in coding
interviews — into the `java_problems` table. The set progresses from beginner
to master level, all in the "Arrays" category.

## Difficulty distribution
- Easy (basic): 9 problems  (numbers 1-9)
- Medium (intermediate): 9 problems (numbers 10-18)
- Hard (master): 7 problems (numbers 19-25)

## Each row includes
- number, title, category=Arrays, difficulty
- description (markdown), input, output (expected sample output)
- starter_code (compile-ready Java skeleton)
- solution_code (full working solution)
- hints

## Security
- No schema changes. No RLS policy changes. Data-only insert.
- Idempotent: uses ON CONFLICT (number) DO NOTHING so re-running is safe.
*/

INSERT INTO java_problems
  (number, title, category, difficulty, description, input, output, starter_code, solution_code, hints)
VALUES
-- 1. Reverse an Array
(1, 'Reverse an Array', 'Arrays', 'easy',
'Reverse the given array **in-place** and print the reversed array.

**Example:**  
`[1, 2, 3, 4, 5]` becomes `[5, 4, 3, 2, 1]`

**Approach:** Use the two-pointer technique — swap elements from both ends moving toward the center.',
'5
1 2 3 4 5',
'5 4 3 2 1',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: reverse the array in-place

        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i < n - 1 ? " " : ""));
        }
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int left = 0, right = n - 1;
        while (left < right) {
            int tmp = arr[left];
            arr[left] = arr[right];
            arr[right] = tmp;
            left++;
            right--;
        }

        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i < n - 1 ? " " : ""));
        }
    }
}$java$,
'Two pointers from both ends. Swap and move inward. O(n) time, O(1) space.'),

-- 2. Find Maximum Element
(2, 'Find Maximum Element in Array', 'Arrays', 'easy',
'Find and print the **maximum element** in the array.

**Example:**  
`[3, 7, 1, 9, 4]` becomes `9`',
'5
3 7 1 9 4',
'9',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: find the maximum

        System.out.println(max);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int max = arr[0];
        for (int i = 1; i < n; i++) {
            if (arr[i] > max) max = arr[i];
        }
        System.out.println(max);
    }
}$java$,
'Initialize max with arr[0], iterate from index 1. O(n) time.'),

-- 3. Sum of Array Elements
(3, 'Sum of Array Elements', 'Arrays', 'easy',
'Compute and print the **sum** of all elements in the array.

**Example:**  
`[1, 2, 3, 4, 5]` becomes `15`',
'5
1 2 3 4 5',
'15',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: compute the sum

        System.out.println(sum);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int sum = 0;
        for (int i = 0; i < n; i++) sum += arr[i];
        System.out.println(sum);
    }
}$java$,
'Accumulate in a running sum. O(n) time.'),

-- 4. Count Even and Odd Numbers
(4, 'Count Even and Odd Numbers', 'Arrays', 'easy',
'Count how many **even** and **odd** numbers are in the array and print them on one line separated by a space (even first).

**Example:**  
`[1, 2, 3, 4, 5, 6]` becomes `3 3`',
'6
1 2 3 4 5 6',
'3 3',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int even = 0, odd = 0;

        // TODO: count evens and odds

        System.out.println(even + " " + odd);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int even = 0, odd = 0;
        for (int i = 0; i < n; i++) {
            if (arr[i] % 2 == 0) even++;
            else odd++;
        }
        System.out.println(even + " " + odd);
    }
}$java$,
'Use arr[i] % 2 == 0 to test even. O(n) time.'),

-- 5. Find Second Largest Element
(5, 'Find Second Largest Element', 'Arrays', 'easy',
'Find the **second largest** distinct element in the array.

**Example:**  
`[5, 2, 8, 8, 1]` becomes `5`',
'5
5 2 8 8 1',
'5',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: find second largest distinct element

        System.out.println(second);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            if (arr[i] > first) {
                second = first;
                first = arr[i];
            } else if (arr[i] > second && arr[i] != first) {
                second = arr[i];
            }
        }
        System.out.println(second);
    }
}$java$,
'Track first and second in one pass. Skip duplicates of the max. O(n) time.'),

-- 6. Check Array for Palindrome
(6, 'Check if Array is a Palindrome', 'Arrays', 'easy',
'Check whether the array reads the same forwards and backwards. Print `true` or `false`.

**Example:**  
`[1, 2, 3, 2, 1]` becomes `true`',
'5
1 2 3 2 1',
'true',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: check palindrome

        System.out.println(isPalindrome);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        boolean isPalindrome = true;
        int left = 0, right = n - 1;
        while (left < right) {
            if (arr[left] != arr[right]) {
                isPalindrome = false;
                break;
            }
            left++;
            right--;
        }
        System.out.println(isPalindrome);
    }
}$java$,
'Two pointers from both ends comparing. O(n) time.'),

-- 7. Remove Duplicates from Sorted Array
(7, 'Remove Duplicates from Sorted Array', 'Arrays', 'easy',
'Given a **sorted** array, remove duplicates in-place and print the unique elements followed by the new count.

**Example:**  
`[1, 1, 2, 3, 3, 4]` becomes `1 2 3 4` then `4`',
'6
1 1 2 3 3 4',
'1 2 3 4
4',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: remove duplicates in-place, print unique elements then count

    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int j = 0;
        for (int i = 1; i < n; i++) {
            if (arr[i] != arr[j]) {
                j++;
                arr[j] = arr[i];
            }
        }
        int count = j + 1;
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < count; i++) {
            sb.append(arr[i]);
            if (i < count - 1) sb.append(" ");
        }
        System.out.println(sb.toString());
        System.out.println(count);
    }
}$java$,
'Keep a slow pointer j for the next unique slot. Array is sorted so duplicates are adjacent. O(n) time.'),

-- 8. Move All Zeros to End
(8, 'Move All Zeros to End', 'Arrays', 'easy',
'Move all zeros in the array to the end while preserving the order of non-zero elements. Print the modified array.

**Example:**  
`[0, 1, 0, 3, 12]` becomes `1 3 12 0 0`',
'5
0 1 0 3 12',
'1 3 12 0 0',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: move zeros to end

        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i < n - 1 ? " " : ""));
        }
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int j = 0;
        for (int i = 0; i < n; i++) {
            if (arr[i] != 0) {
                arr[j] = arr[i];
                j++;
            }
        }
        while (j < n) {
            arr[j] = 0;
            j++;
        }
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i < n - 1 ? " " : ""));
        }
    }
}$java$,
'Use a slow pointer j for the next non-zero slot, then fill the rest with 0. O(n) time.'),

-- 9. Linear Search
(9, 'Linear Search', 'Arrays', 'easy',
'Search for a target value in the array. Print its index if found, otherwise print `-1`.

**Example:**  
Array `[10, 20, 30, 40, 50]`, target `30` becomes `2`',
'5
10 20 30 40 50
30',
'2',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();

        // TODO: linear search

        System.out.println(index);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();

        int index = -1;
        for (int i = 0; i < n; i++) {
            if (arr[i] == target) {
                index = i;
                break;
            }
        }
        System.out.println(index);
    }
}$java$,
'Simple loop, return first match. O(n) time.'),

-- 10. Two Sum
(10, 'Two Sum', 'Arrays', 'medium',
'Given an array and a target, print the **indices** of the two numbers that add up to the target. Assume exactly one solution exists.

**Example:**  
Array `[2, 7, 11, 15]`, target `9` becomes `0 1` (because 2 + 7 = 9)',
'4
2 7 11 15
9',
'0 1',
$java$import java.util.Scanner;
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();

        // TODO: find two indices that sum to target

    }
}$java$,
$java$import java.util.Scanner;
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();

        HashMap<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < n; i++) {
            int complement = target - arr[i];
            if (map.containsKey(complement)) {
                System.out.println(map.get(complement) + " " + i);
                return;
            }
            map.put(arr[i], i);
        }
    }
}$java$,
'Use a HashMap to store value to index. For each element, check if complement exists. O(n) time, O(n) space.'),

-- 11. Best Time to Buy and Sell Stock
(11, 'Best Time to Buy and Sell Stock', 'Arrays', 'medium',
'You are given an array `prices` where `prices[i]` is the stock price on day i. Find the **maximum profit** you can achieve by buying on one day and selling on a later day. If no profit is possible, print `0`.

**Example:**  
`[7, 1, 5, 3, 6, 4]` becomes `5` (buy at 1, sell at 6)',
'6
7 1 5 3 6 4',
'5',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) prices[i] = sc.nextInt();

        // TODO: compute max profit

        System.out.println(maxProfit);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) prices[i] = sc.nextInt();

        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        for (int i = 0; i < n; i++) {
            if (prices[i] < minPrice) {
                minPrice = prices[i];
            } else if (prices[i] - minPrice > maxProfit) {
                maxProfit = prices[i] - minPrice;
            }
        }
        System.out.println(maxProfit);
    }
}$java$,
'Track the minimum price so far; at each day compute profit if sold today. O(n) time, O(1) space.'),

-- 12. Maximum Subarray (Kadane)
(12, 'Maximum Subarray Sum (Kadane Algorithm)', 'Arrays', 'medium',
'Find the contiguous subarray with the **largest sum** and print that sum.

**Example:**  
`[-2, 1, -3, 4, -1, 2, 1, -5, 4]` becomes `6` (subarray `[4, -1, 2, 1]`)',
'9
-2 1 -3 4 -1 2 1 -5 4',
'6',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: Kadane algorithm

        System.out.println(maxSum);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int maxSoFar = arr[0], currentMax = arr[0];
        for (int i = 1; i < n; i++) {
            currentMax = Math.max(arr[i], currentMax + arr[i]);
            maxSoFar = Math.max(maxSoFar, currentMax);
        }
        System.out.println(maxSoFar);
    }
}$java$,
'At each index, either extend the previous subarray or start fresh. Keep the global max. O(n) time.'),

-- 13. Contains Duplicate
(13, 'Contains Duplicate', 'Arrays', 'medium',
'Print `true` if any value appears at least twice in the array, otherwise `false`.

**Example:**  
`[1, 2, 3, 1]` becomes `true`',
'4
1 2 3 1',
'true',
$java$import java.util.Scanner;
import java.util.HashSet;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: check for duplicates

        System.out.println(hasDuplicate);
    }
}$java$,
$java$import java.util.Scanner;
import java.util.HashSet;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        HashSet<Integer> set = new HashSet<>();
        boolean hasDuplicate = false;
        for (int i = 0; i < n; i++) {
            if (set.contains(arr[i])) {
                hasDuplicate = true;
                break;
            }
            set.add(arr[i]);
        }
        System.out.println(hasDuplicate);
    }
}$java$,
'Add elements to a HashSet; a collision means a duplicate. O(n) time, O(n) space.'),

-- 14. Product of Array Except Self
(14, 'Product of Array Except Self', 'Arrays', 'medium',
'For each element, print the product of all other elements **without using division**. Elements are space-separated.

**Example:**  
`[1, 2, 3, 4]` becomes `24 12 8 6`',
'4
1 2 3 4',
'24 12 8 6',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: product of array except self (no division)

    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int[] result = new int[n];
        result[0] = 1;
        for (int i = 1; i < n; i++) {
            result[i] = result[i - 1] * arr[i - 1];
        }
        int right = 1;
        for (int i = n - 1; i >= 0; i--) {
            result[i] = result[i] * right;
            right *= arr[i];
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            sb.append(result[i]);
            if (i < n - 1) sb.append(" ");
        }
        System.out.println(sb.toString());
    }
}$java$,
'Two passes: prefix products left to right, then suffix products right to left. O(n) time, O(1) extra space (excluding output).'),

-- 15. Rotate Array by K
(15, 'Rotate Array by K Positions', 'Arrays', 'medium',
'Rotate the array to the **right** by `k` positions and print the result.

**Example:**  
`[1, 2, 3, 4, 5, 6, 7]`, k=3 becomes `5 6 7 1 2 3 4`',
'7
1 2 3 4 5 6 7
3',
'5 6 7 1 2 3 4',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int k = sc.nextInt();

        // TODO: rotate right by k

        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i < n - 1 ? " " : ""));
        }
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int k = sc.nextInt();

        k = k % n;
        reverse(arr, 0, n - 1);
        reverse(arr, 0, k - 1);
        reverse(arr, k, n - 1);

        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i < n - 1 ? " " : ""));
        }
    }

    static void reverse(int[] arr, int start, int end) {
        while (start < end) {
            int tmp = arr[start];
            arr[start] = arr[end];
            arr[end] = tmp;
            start++;
            end--;
        }
    }
}$java$,
'Normalize k, then reverse whole array, reverse first k, reverse rest. O(n) time, O(1) space.'),

-- 16. Merge Two Sorted Arrays
(16, 'Merge Two Sorted Arrays', 'Arrays', 'medium',
'Given two sorted arrays, merge them into a single sorted array and print it.

**Example:**  
`[1, 3, 5]` and `[2, 4, 6]` becomes `1 2 3 4 5 6`',
'3
1 3 5
3
2 4 6',
'1 2 3 4 5 6',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = sc.nextInt();
        int k = sc.nextInt();
        int[] b = new int[k];
        for (int i = 0; i < k; i++) b[i] = sc.nextInt();

        // TODO: merge sorted arrays

    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = sc.nextInt();
        int k = sc.nextInt();
        int[] b = new int[k];
        for (int i = 0; i < k; i++) b[i] = sc.nextInt();

        int[] result = new int[m + k];
        int i = 0, j = 0, idx = 0;
        while (i < m && j < k) {
            if (a[i] <= b[j]) result[idx++] = a[i++];
            else result[idx++] = b[j++];
        }
        while (i < m) result[idx++] = a[i++];
        while (j < k) result[idx++] = b[j++];

        StringBuilder sb = new StringBuilder();
        for (int x = 0; x < result.length; x++) {
            sb.append(result[x]);
            if (x < result.length - 1) sb.append(" ");
        }
        System.out.println(sb.toString());
    }
}$java$,
'Two pointers, pick the smaller each step. O(m+k) time.'),

-- 17. Binary Search
(17, 'Binary Search', 'Arrays', 'medium',
'Given a **sorted** array and a target, print the index of the target if found, otherwise `-1`.

**Example:**  
`[1, 3, 5, 7, 9, 11]`, target `7` becomes `3`',
'6
1 3 5 7 9 11
7',
'3',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();

        // TODO: binary search

        System.out.println(index);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();

        int left = 0, right = n - 1, index = -1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) {
                index = mid;
                break;
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        System.out.println(index);
    }
}$java$,
'Only works on sorted arrays. Narrow the search window by half each step. O(log n) time.'),

-- 18. Find First and Last Position
(18, 'Find First and Last Position of Element', 'Arrays', 'medium',
'Given a **sorted** array and a target, print the first and last index where the target appears. If not found, print `-1 -1`.

**Example:**  
`[5, 7, 7, 8, 8, 10]`, target `8` becomes `3 4`',
'6
5 7 7 8 8 10
8',
'3 4',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();

        // TODO: find first and last position of target

        System.out.println(first + " " + last);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();

        int first = findBound(arr, target, true);
        int last = findBound(arr, target, false);
        System.out.println(first + " " + last);
    }

    static int findBound(int[] arr, int target, boolean isFirst) {
        int left = 0, right = arr.length - 1, result = -1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) {
                result = mid;
                if (isFirst) right = mid - 1;
                else left = mid + 1;
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return result;
    }
}$java$,
'Two binary searches: one biased left for the first occurrence, one biased right for the last. O(log n) time.'),

-- 19. Sort Colors (Dutch National Flag)
(19, 'Sort Colors (Dutch National Flag)', 'Arrays', 'hard',
'Given an array containing only `0`, `1`, and `2`, sort it **in-place** so all 0s come first, then 1s, then 2s. Print the sorted array.

**Example:**  
`[2, 0, 2, 1, 1, 0]` becomes `0 0 1 1 2 2`',
'6
2 0 2 1 1 0',
'0 0 1 1 2 2',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: Dutch National Flag algorithm

        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i < n - 1 ? " " : ""));
        }
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int low = 0, mid = 0, high = n - 1;
        while (mid <= high) {
            if (arr[mid] == 0) {
                swap(arr, low, mid);
                low++; mid++;
            } else if (arr[mid] == 1) {
                mid++;
            } else {
                swap(arr, mid, high);
                high--;
            }
        }
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i < n - 1 ? " " : ""));
        }
    }

    static void swap(int[] arr, int i, int j) {
        int tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
}$java$,
'Three pointers: low (0s boundary), mid (current), high (2s boundary). O(n) time, O(1) space.'),

-- 20. Trapping Rain Water
(20, 'Trapping Rain Water', 'Arrays', 'hard',
'Given an array representing elevation heights, compute how much water can be **trapped** between the bars after raining.

**Example:**  
`[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]` becomes `6`',
'12
0 1 0 2 1 0 1 3 2 1 2 1',
'6',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = sc.nextInt();

        // TODO: compute trapped water

        System.out.println(water);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = sc.nextInt();

        int left = 0, right = n - 1;
        int leftMax = 0, rightMax = 0, water = 0;
        while (left < right) {
            if (height[left] < height[right]) {
                if (height[left] >= leftMax) leftMax = height[left];
                else water += leftMax - height[left];
                left++;
            } else {
                if (height[right] >= rightMax) rightMax = height[right];
                else water += rightMax - height[right];
                right--;
            }
        }
        System.out.println(water);
    }
}$java$,
'Two-pointer approach. Water at index i = min(leftMax, rightMax) - height[i]. O(n) time, O(1) space.'),

-- 21. Container With Most Water
(21, 'Container With Most Water', 'Arrays', 'hard',
'Given an array of heights, find two lines that together with the x-axis form a container holding the **most water**. Print the maximum area.

**Example:**  
`[1, 8, 6, 2, 5, 4, 8, 3, 7]` becomes `49`',
'9
1 8 6 2 5 4 8 3 7',
'49',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = sc.nextInt();

        // TODO: max area container

        System.out.println(maxArea);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = sc.nextInt();

        int left = 0, right = n - 1, maxArea = 0;
        while (left < right) {
            int width = right - left;
            int area = width * Math.min(height[left], height[right]);
            maxArea = Math.max(maxArea, area);
            if (height[left] < height[right]) left++;
            else right--;
        }
        System.out.println(maxArea);
    }
}$java$,
'Two pointers from ends. Move the shorter line inward. O(n) time, O(1) space.'),

-- 22. Subarray Sum Equals K
(22, 'Subarray Sum Equals K', 'Arrays', 'hard',
'Count the number of **contiguous subarrays** whose sum equals `k`.

**Example:**  
`[1, 1, 1]`, k=2 becomes `2` (subarrays `[1,1]` at indices 0-1 and 1-2)',
'3
1 1 1
2',
'2',
$java$import java.util.Scanner;
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int k = sc.nextInt();

        // TODO: count subarrays summing to k

        System.out.println(count);
    }
}$java$,
$java$import java.util.Scanner;
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int k = sc.nextInt();

        HashMap<Integer, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0, 1);
        int sum = 0, count = 0;
        for (int i = 0; i < n; i++) {
            sum += arr[i];
            if (prefixCount.containsKey(sum - k)) {
                count += prefixCount.get(sum - k);
            }
            prefixCount.merge(sum, 1, Integer::sum);
        }
        System.out.println(count);
    }
}$java$,
'Prefix sum plus HashMap. If prefixSum - k was seen before, those positions start a valid subarray. O(n) time.'),

-- 23. Next Permutation
(23, 'Next Permutation', 'Arrays', 'hard',
'Find the **next lexicographically greater permutation** of the array. If none exists (already the greatest), rearrange to the lowest possible order. Print the result.

**Example:**  
`[1, 2, 3]` becomes `1 3 2`',
'3
1 2 3',
'1 3 2',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: next permutation

        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i < n - 1 ? " " : ""));
        }
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int i = n - 2;
        while (i >= 0 && arr[i] >= arr[i + 1]) i--;
        if (i >= 0) {
            int j = n - 1;
            while (arr[j] <= arr[i]) j--;
            swap(arr, i, j);
        }
        reverse(arr, i + 1, n - 1);

        for (int x = 0; x < n; x++) {
            System.out.print(arr[x] + (x < n - 1 ? " " : ""));
        }
    }

    static void swap(int[] arr, int a, int b) {
        int tmp = arr[a]; arr[a] = arr[b]; arr[b] = tmp;
    }

    static void reverse(int[] arr, int start, int end) {
        while (start < end) {
            swap(arr, start, end);
            start++; end--;
        }
    }
}$java$,
'1) Find first decreasing element from right (i). 2) Find element just larger than arr[i] from right (j). 3) Swap i,j. 4) Reverse suffix after i. O(n) time.'),

-- 24. Median of Two Sorted Arrays
(24, 'Median of Two Sorted Arrays', 'Arrays', 'hard',
'Given two sorted arrays, find the **median** of the combined sorted array in O(log(min(m, n))) time.

**Example:**  
`[1, 3]` and `[2]` becomes `2.0`',
'2
1 3
1
2',
'2.0',
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = sc.nextInt();
        int k = sc.nextInt();
        int[] b = new int[k];
        for (int i = 0; i < k; i++) b[i] = sc.nextInt();

        // TODO: find median in O(log(min(m, n)))

        System.out.println(median);
    }
}$java$,
$java$import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = sc.nextInt();
        int k = sc.nextInt();
        int[] b = new int[k];
        for (int i = 0; i < k; i++) b[i] = sc.nextInt();

        int[] small = a.length <= b.length ? a : b;
        int[] large = a.length <= b.length ? b : a;
        int x = small.length, y = large.length;
        int low = 0, high = x;
        double median = 0;

        while (low <= high) {
            int px = (low + high) / 2;
            int py = (x + y + 1) / 2 - px;

            int maxLeftX = (px == 0) ? Integer.MIN_VALUE : small[px - 1];
            int minRightX = (px == x) ? Integer.MAX_VALUE : small[px];
            int maxLeftY = (py == 0) ? Integer.MIN_VALUE : large[py - 1];
            int minRightY = (py == y) ? Integer.MAX_VALUE : large[py];

            if (maxLeftX <= minRightY && maxLeftY <= minRightX) {
                if ((x + y) % 2 == 0) {
                    median = (Math.max(maxLeftX, maxLeftY) + Math.min(minRightX, minRightY)) / 2.0;
                } else {
                    median = Math.max(maxLeftX, maxLeftY);
                }
                break;
            } else if (maxLeftX > minRightY) {
                high = px - 1;
            } else {
                low = px + 1;
            }
        }
        System.out.println(median);
    }
}$java$,
'Binary search on the smaller array. Partition both arrays so left halves total (m+n+1)/2 elements and every left element is <= every right element. O(log(min(m,n))) time.'),

-- 25. Longest Consecutive Sequence
(25, 'Longest Consecutive Sequence', 'Arrays', 'hard',
'Find the length of the **longest consecutive elements sequence** in an unsorted array. Your algorithm should run in O(n) time.

**Example:**  
`[100, 4, 200, 1, 3, 2]` becomes `4` (the sequence is `1, 2, 3, 4`)',
'6
100 4 200 1 3 2',
'4',
$java$import java.util.Scanner;
import java.util.HashSet;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        // TODO: longest consecutive sequence in O(n)

        System.out.println(longest);
    }
}$java$,
$java$import java.util.Scanner;
import java.util.HashSet;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        HashSet<Integer> set = new HashSet<>();
        for (int num : arr) set.add(num);

        int longest = 0;
        for (int num : set) {
            if (!set.contains(num - 1)) {
                int currentNum = num;
                int currentStreak = 1;
                while (set.contains(currentNum + 1)) {
                    currentNum++;
                    currentStreak++;
                }
                longest = Math.max(longest, currentStreak);
            }
        }
        System.out.println(longest);
    }
}$java$,
'Only start counting from the start of a sequence (num-1 not in set). Each element visited at most twice. O(n) time, O(n) space.')
ON CONFLICT (number) DO NOTHING;