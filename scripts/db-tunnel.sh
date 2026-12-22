#!/usr/bin/env bash
# Usage: scripts/db-tunnel.sh [local-port]
# Requires AWS CLI credentials and the Session Manager plugin. Ctrl-C closes it.
set -euo pipefail

local_port="${1:-5432}"
region=us-east-2
response=$(aws ec2 describe-instances --region "$region" \
  --filters Name=tag:Name,Values=shared Name=tag:Project,Values=shared Name=instance-state-name,Values=running \
  --query 'Reservations[].Instances[].InstanceId' --output text)
if [[ ! "$response" =~ ^i-[0-9a-f]+$ ]]; then
  printf '%s\n' 'Expected exactly one running shared production instance.' >&2
  exit 1
fi

printf 'Forwarding localhost:%s to colist Postgres on %s\n' "$local_port" "$response"
aws ssm start-session --region "$region" --target "$response" \
  --document-name AWS-StartPortForwardingSession \
  --parameters "portNumber=5200,localPortNumber=$local_port"
