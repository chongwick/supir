class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
SEQ_DENIED = %w[
    ARGF Binding Dir ENV Etc Fiddle File FileTest FileUtils Gem IO Kernel ObjectSpace Open3 PTY Pathname
    Process RbConfig RubyVM Signal Socket Tempfile TracePoint
].freeze
SEQ_EVALUATORS = %w[class_eval class_exec eval instance_eval instance_exec module_eval module_exec].freeze
SEQ_PUBLIC = %w[
    class dup equal? freeze frozen? inspect instance_variable_defined? instance_variables is_a? itself methods
    nil? object_id respond_to? tap to_s
].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
SEQ_METHOD = Kernel.instance_method(:method)
def __const(name)
    path = name.to_s.delete_prefix("\\").gsub("\\", "::")
    path.split("::").any? { |part| SEQ_DENIED.include?(part) } ? nil : Object.const_get(path)
rescue NameError, LoadError
    nil
end
def __reach(object, name)
    return nil if SEQ_EVALUATORS.include?(name) || !object.respond_to?(name)
    found = SEQ_METHOD.bind_call(object, name)
    return found if SEQ_PUBLIC.include?(name)
    return nil if [Kernel, BasicObject, Object].include?(found.owner)
    Kernel.method_defined?(name) && !__own?(found.source_location) ? nil : found
rescue TypeError, NameError
    nil
end
def __own?(place)
    !place.nil? && (place[0] == __FILE__ || place[0].start_with?("(eval"))
end
def __apply(found, args, named, block)
    if found.arity >= 0 && args.size != found.arity && named.empty?
        args = args.first(found.arity) + [nil] * [found.arity - args.size, 0].max
    end
    if block || __own?(found.source_location) || found.name == :new || Proc === found.receiver || Method === found.receiver
        return found.call(*args, **named, &block)
    end
    begin
        found.call(*args, **named)
    rescue *SEQ_TOLERATED
        return nil if args.empty? || !args.last.nil?
        args = args.reverse.drop_while(&:nil?).reverse
        retry
    end
end
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop(object, name)
    case object
    when nil then return nil
    when Hash
        return object[name] if object.key?(name)
        return object[name.to_sym] if String === name && object.key?(name.to_sym)
    when Array
        return object[name] if Integer === name
        return object[name.to_i] if String === name && name.match?(/\A[0-9]{1,9}\z/)
    when Module
        return __const("#{object}::#{name}") if String === name && name.match?(/\A[A-Z]\w*\z/) && object.const_defined?(name)
    end
    ivar = :"@#{__clean(name)}"
    return object.instance_variable_get(ivar) if object.instance_variable_defined?(ivar)
    found = __reach(object, name.to_s)
    return found if found.nil?
    found.arity.between?(-1, 0) ? __apply(found, [], {}, nil) : found
end
def __prop_set(object, name, value)
    if Hash === object || (Array === object && Integer === name)
        object[name] = value
    elsif object.respond_to?("#{name}=")
        object.public_send("#{name}=", value)
    elsif !object.frozen?
        object.instance_variable_set(:"@#{__clean(name)}", value)
    end
    value
end
def __store(object, key, value)
    case object
    when nil, true, false, Numeric, Symbol, String then value
    when Array then Integer === key ? value : __prop_set(object, key, value)
    else __prop_set(object, key, value)
    end
rescue *SEQ_TOLERATED
    value
end
def __at(object, key)
    object[key]
rescue StandardError
    __prop(object, key)
end
def __put(object, key, value)
    object[key] = value
rescue StandardError
    __store(object, key, value)
end
def __path(object, *keys)
    keys.each do |key|
        inner = __at(object, key)
        inner = __put(object, key, {}) if inner.nil?
        object = inner
    end
    object
end
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
end
def __unset(object, keys, name = nil)
    last = name.nil? ? keys.pop : nil
    keys.each { |key| object = __at(object, key) }
    if Hash === object
        object.delete(name.nil? ? last : name)
    elsif object.frozen?
        nil
    elsif !name.nil?
        ivar = :"@#{__clean(name)}"
        object.remove_instance_variable(ivar) if object.instance_variable_defined?(ivar)
    elsif Array === object && Integer === last && last.abs < object.size
        object[last] = nil
    end
    nil
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
v4 = [0, 9, "a"]
v28 = (4[1] rescue __prop(4, 1))
v9 = { "a" => 1, 2 => v28 }
begin
    v33 = StandardError.new("boom")
    raise(__thrown(v33))
ensure
    puts("done")
    v44 = nil
    puts("d")
end
puts(v28)
v29 = nil
v12 = (((v4 ||= {})[v29] = 1) rescue __store(v4, v29, 1))
v26 = __unset(v9, [4])
v14 = __append((v26 ||= []), 4)
v36 = nil
v17 = (v44[v36] += 1)
v5 = "a"
v21 = __put(__path((v5 ||= {}), "c"), 5, 7)
v24 = [*v4, 0]
v16 = "a"
v30 = (v16 = nil)
