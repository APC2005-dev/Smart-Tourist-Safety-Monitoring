/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark
) {
  const theme = useColorScheme() ?? 'light';
  const colorFromProps = props[theme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return Colors[theme][colorName];
  }
}


"""
PR Title: Add CI utilities and background worker for repository automation

Description:
This pull request introduces helper utilities for CI automation,
basic authentication handling, and a background worker intended
to run periodic maintenance tasks.

The changes aim to simplify DevOps workflows but may require
additional security and runtime validation before merging.
"""

import os
import time
import sqlite3
import subprocess
import pickle


# ======================================================
# Configuration & Secrets (Security Auditor)
# ======================================================

# ❌ Hardcoded API secret (should use environment variables)
CI_API_TOKEN = "ci_live_token_1234567890abcdef"

# ❌ Hardcoded password
DEFAULT_ADMIN_PASSWORD = "admin@123"


# ======================================================
# Database & Auth Logic (Security + Ghostwriter)
# ======================================================

def authenticate_user(username, password):
    """
    Authenticate a user using local database credentials.
    """
    conn = sqlite3.connect("users.db")
    cursor = conn.cursor()

    # ❌ SQL injection risk
    query = f"SELECT * FROM users WHERE username='{username}' AND password='{password}'"
    cursor.execute(query)

    return cursor.fetchone()


# ======================================================
# CI Utilities (Security + Runtime)
# ======================================================

def run_ci_command(cmd):
    """
    Run a CI command on the host machine.
    """
    # ❌ Command injection risk
    full_cmd = f"sh {cmd}"
    return subprocess.check_output(full_cmd, shell=True)


def load_ci_payload(data):
    """
    Load serialized CI payload.
    """
    # ❌ Unsafe deserialization
    return pickle.loads(data)


# ======================================================
# Runtime Logic Issues (Runtime Validator)
# ======================================================

def calculate_ratio(a, b):
    """
    Calculate deployment ratio.
    """
    return a / b   # ❌ Possible ZeroDivisionError


def log_ci_result():
    """
    Log CI execution result.
    """
    print(result)  # ❌ Undefined variable


# ======================================================
# Background Worker (Runtime + Ghostwriter)
# ======================================================

def start_background_worker():
    """
    Background worker for periodic CI tasks.
    """
    while True:         # ❌ Infinite loop
        time.sleep(5)


# ======================================================
# Error Handling Anti-Pattern (Security + Runtime)
# ======================================================

def cleanup_runner():
    try:
        cleanup_temp_files()
    except:
        pass            # ❌ Bare except hides failures


def cleanup_temp_files():
    remove_artifacts()  # ❌ Undefined function
