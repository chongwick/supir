    proc = Proc.new { }
    proc.object_id
    proc.clone.object_id # Would crash with RUBY_DEBUG=1
