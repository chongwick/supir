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
begin
    v25 = Ractor.new() do
        v23 = M.str()
        next v23
    end
    v26 = v25.join()
rescue *__rescues("Ractor::RemoteError") => v28
    v29 = v28.cause()
    v30 = v29.message()
end
begin
    v10 = proc do
        v11 = M.str()
        next v11
    end
rescue *__rescues("Ractor::RemoteError") => v16
    v17 = v16.cause()
    v18 = v17.message()
end
