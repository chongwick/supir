SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
def __regex(source, flags)
    options = (flags.include?("i") ? 1 : 0) | (flags.include?("x") ? 2 : 0) | (flags.include?("m") ? 4 : 0)
    Regexp.new(source, options)
rescue RegexpError, ArgumentError
    Regexp.new(Regexp.escape(source))
end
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
end
v6 = Ractor.new() do
    v14 = false.dup()
    v15 = Encoding::EUC_JP
    v16 = v14.force_encoding(v15)
    v17 = __regex("(b)", "")
    v18 = v16.=~(v17)
    v4 = C.set_temporary_name(v18)
    next v4
end
begin
    v8 = v6.join()
rescue *__rescues("Ractor::RemoteError") => v10
    v11 = v10.cause()
    v12 = v11.message()
end
