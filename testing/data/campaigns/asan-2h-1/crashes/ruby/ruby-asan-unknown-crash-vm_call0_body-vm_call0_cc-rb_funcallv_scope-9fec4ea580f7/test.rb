SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
def __const(name)
    path = name.to_s.delete_prefix("\\").gsub("\\", "::")
    path.split("::").any? { |part| SEQ_DENIED.include?(part) } ? nil : Object.const_get(path)
rescue NameError, LoadError
    nil
end
def __rescues(*names)
    found = names.map { |name| __const(name) }.select { |cls| Class === cls && cls <= Exception }
    found.empty? ? [StandardError] : found
end
class C
    @@cv = 1
end
v8 = Ractor.new() do
    v4 = :remove_class_variable
    v17 = (1..3)
    v18 = v17.lazy()
    v6 = C.send(v4, v18)
    next v6
end
begin
    v10 = v8.join()
rescue *__rescues("Ractor::RemoteError") => v12
    v13 = v12.cause()
    v14 = v13.message()
end
