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
    def m()
        v19 = ->(v21 = Float::EPSILON, *v22) do
            return "bar"
        end
    end
end
v8 = Ractor.new() do
    v4 = :private
    v6 = C.send(v4, (-9223372036854775808))
    next v6
end
begin
    v10 = v8.join()
rescue *__rescues("Ractor::RemoteError") => v12
    v13 = v12.cause()
    v14 = v13.message()
end
