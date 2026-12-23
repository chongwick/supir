def _exec_scope(...)
  instance_exec(...)
end

def ok args, body
  _exec_scope(*args, &body)
end

ok(["ok"], ->(x) { x })
