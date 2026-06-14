#!/usr/bin/env python3
"""Hook: check specs/ for pending tasks"""
import json, sys, os

def main():
    try:
        input_data = json.loads(sys.stdin.read())
    except:
        input_data = {}
    project_dir = os.environ.get('CLAUDE_PROJECT_DIR', os.getcwd())
    specs_dir = os.path.join(project_dir, 'specs')
    if not os.path.isdir(specs_dir):
        return output({'continue': True})
    pending = []
    for name in os.listdir(specs_dir):
        tf = os.path.join(specs_dir, name, 'tasks.md')
        if os.path.isfile(tf):
            with open(tf) as f:
                c = f.read()
            p = c.count('- [ ]')
            t = c.count('- [ ]') + c.count('- [x]')
            if p > 0:
                pending.append((name, p, t))
    if pending:
        msg = ['[xj] specs with pending tasks:']
        for n, p, t in pending:
            msg.append(f'  specs/{n}: {p}/{t} remaining')
        msg.append('Run /xj:ai to continue')
        return output({'continue': True, 'systemMessage': '\n'.join(msg)})
    return output({'continue': True})

def output(data):
    print(json.dumps(data))
    sys.exit(0)

if __name__ == '__main__':
    main()
