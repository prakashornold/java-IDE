import { SupportedLanguage } from '../types/compiler.types';

export const DEFAULT_JAVA_CODE = `
import java.util.stream.*;
import java.io.*;

public class Main {
    public static void main(String[] args) {
        System.out.println("╔════════════════════════════════════════════════════════╗");
        System.out.println("║   Welcome to JavaCodingPractice.com                   ║");
        System.out.println("║   Your Online Java IDE for Interview Preparation      ║");
        System.out.println("╚════════════════════════════════════════════════════════╝");
        System.out.println();

    
    
        System.out.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        System.out.println("👈 Select a problem from the sidebar to begin!");
        System.out.println("🔥 Or write your own Java code here and click Run!");
    }
}`;

export const DEFAULT_PYTHON_CODE = `print("╔════════════════════════════════════════════════════════╗")
print("║   Welcome to JavaCodingPractice.com                   ║")
print("║   Your Online Java IDE for Interview Preparation      ║")
print("╚════════════════════════════════════════════════════════╝")
print()
print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
print("👈 Select a problem from the sidebar to begin!")
print("🔥 Or write your own Python code here and click Run!")
`;

export function getDefaultCode(language: SupportedLanguage): string {
  return language === 'python' ? DEFAULT_PYTHON_CODE : DEFAULT_JAVA_CODE;
}
