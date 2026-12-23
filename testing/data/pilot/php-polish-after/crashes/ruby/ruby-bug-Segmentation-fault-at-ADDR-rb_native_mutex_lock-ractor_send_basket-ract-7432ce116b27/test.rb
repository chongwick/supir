class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
SEQ_BLOCKED = %w[abort exec exit! fork gets readline readlines select sleep spawn syscall system test].freeze
SEQ_ALIASES = {
    "getMessage" => "message", "toString" => "to_s", "__toString" => "to_s", "forEach" => "each",
    "indexOf" => "index", "lastIndexOf" => "rindex", "toUpperCase" => "upcase", "toLowerCase" => "downcase",
    "charAt" => "slice", "charCodeAt" => "getbyte", "includes" => "include?", "has" => "include?",
    "hasOwnProperty" => "key?", "some" => "any?", "every" => "all?", "findIndex" => "index",
    "trim" => "strip", "test" => "match?", "exec" => "match", "startsWith" => "start_with?",
    "endsWith" => "end_with?", "substring" => "slice", "replaceAll" => "gsub", "add" => "push",
    "get" => "fetch", "set" => "store", "toFixed" => "round", "valueOf" => "itself", "flatMap" => "flat_map",
    "__invoke" => "call", "ceil" => "ceil", "random" => "rand"
}.freeze
SEQ_BLOCK_METHODS = %w[each any? all? index rindex flat_map map filter find reduce sort select sort_by].freeze
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __instanceof(value, cls)
    cls = __const(cls) if String === cls
    Module === cls && cls === value
end
def __clone(value)
    value.dup
rescue StandardError
    value
end
def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __js_and(left, right)
    __js_true(left) ? right : left
end
def __js_or(left, right)
    __js_true(left) ? left : right
end
def __coalesce(left, right)
    left.nil? ? right : left
end
def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __to_f(value)
    case value
    when true then 1.0
    else value.respond_to?(:to_f) ? value.to_f : 0.0
    end
end
def __to_object(value)
    case value
    when nil then {}
    when Hash then value
    when Array then value.each_with_index.to_h { |item, index| [index, item] }
    when Integer, Float, String, true, false then { "scalar" => value }
    else value
    end
end
def __regex(source, flags)
    options = (flags.include?("i") ? 1 : 0) | (flags.include?("x") ? 2 : 0) | (flags.include?("m") ? 4 : 0)
    Regexp.new(source, options)
rescue RegexpError, ArgumentError
    Regexp.new(Regexp.escape(source))
end
def __const(name)
    Object.const_get(name.to_s.delete_prefix("\\").gsub("\\", "::"))
rescue NameError, LoadError
    nil
end
def __klass(object)
    Module === object ? object : object.class
end
def __parent(name)
    found = __const(name)
    Class === found && found != Class && !found.singleton_class? ? found : Object
end
def __super(object, name, ...)
    parent = Module === object ? object.singleton_class.superclass : object.class.superclass
    parent.instance_method(name).bind_call(object, ...)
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
    when Module
        return object.const_get(name) if String === name && name.match?(/\A[A-Z]\w*\z/) && object.const_defined?(name)
    end
    ivar = :"@#{__clean(name)}"
    return object.instance_variable_get(ivar) if object.instance_variable_defined?(ivar)
    return nil unless object.respond_to?(name.to_s)
    found = object.method(name.to_s)
    found.arity.between?(-1, 0) ? found.call : found
end
def __prop_set(object, name, value)
    if Hash === object || (Array === object && Integer === name)
        object[name] = value
    elsif object.respond_to?("#{name}=")
        object.public_send("#{name}=", value)
    else
        object.instance_variable_set(:"@#{__clean(name)}", value)
    end
    value
end
def __prop_update(object, name)
    __prop_set(object, name, yield(__prop(object, name)))
end
def __static(object, name)
    owner = __klass(object)
    field = :"@@#{__clean(name)}"
    owner.class_variable_defined?(field) ? owner.class_variable_get(field) : __prop(owner, name)
end
def __static_set(object, name, value)
    __klass(object).class_variable_set(:"@@#{__clean(name)}", value)
end
def __static_update(object, name)
    __static_set(object, name, yield(__static(object, name)))
end
def __const_name(name)
    clean = __clean(name)
    clean.start_with?("_") ? "C#{clean}" : clean[0].upcase + clean[1..]
end
def __constant(object, name)
    owner = __klass(object)
    name = __const_name(name)
    owner.const_defined?(name) ? owner.const_get(name) : nil
end
def __constant_set(object, name, value)
    owner = __klass(object)
    name = __const_name(name)
    return value if owner == Object
    owner.send(:remove_const, name) if owner.const_defined?(name, false)
    owner.const_set(name, value)
end
def __constant_update(object, name)
    __constant_set(object, name, yield(__constant(object, name)))
end
def __update(object, key)
    object[key] = yield(object[key])
end
def __path(object, *keys)
    keys.each do |key|
        inner = object[key]
        inner = object[key] = {} if inner.nil?
        object = inner
    end
    object
end
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    else
        object << value
    end
    value
end
def __unset(object, keys, name = nil)
    last = name.nil? ? keys.pop : nil
    keys.each { |key| object = object.nil? ? nil : object[key] }
    if Hash === object
        object.delete(name.nil? ? last : name)
    elsif !name.nil?
        ivar = :"@#{__clean(name)}"
        object.remove_instance_variable(ivar) if object.instance_variable_defined?(ivar)
    elsif Array === object && Integer === last && last.abs < object.size
        object[last] = nil
    end
    nil
end
def __rest(object, keys)
    case object
    when Hash then object.reject { |key, _| keys.include?(key) || keys.include?(key.to_s) }
    else Array(object).drop(keys.grep(Integer).size)
    end
end
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def __pairs(object)
    case object
    when Hash then object.to_a
    when nil, Array, String then __values(object).each_with_index.map { |item, index| [index, item] }
    else
        return object.instance_variables.map { |name| [name.to_s.delete_prefix("@"), object.instance_variable_get(name)] } unless object.respond_to?(:each)
        Enumerator.new do |sink|
            index = -1
            object.each { |item| sink.yield(index += 1, item) }
        end
    end
end
def __foreign(name, ...)
    SEQ_BLOCKED.include?(name) || !respond_to?(name, true) ? nil : __send__(name, ...)
end
def __foreign_send(object, name, *args, **named, &block)
    name = SEQ_ALIASES.fetch(name, name) unless object.respond_to?(name)
    if block.nil? && (Proc === args.last || Method === args.last) && SEQ_BLOCK_METHODS.include?(name)
        block = args.pop.to_proc
    end
    return object.public_send(name, *args, **named, &block) if object.respond_to?(name)
    return args[0].public_send(name, *args.drop(1)) if Math == object && args[0].respond_to?(name)
    found = __prop(object, name)
    found.respond_to?(:call) ? found.call(*args, **named, &block) : nil
end
def __foreign_static(cls, name, ...)
    found = __const(cls)
    found.nil? ? nil : __foreign_send(found, name, ...)
end
def __foreign_new(cls, *args, **named, &block)
    cls = __const(cls) if String === cls
    return Object.new if cls.nil?
    if Class === cls
        args = args.first(1) if cls <= Exception
        return cls.respond_to?(:new) ? cls.new(*args, **named, &block) : Object.new
    end
    cls.call(*args, **named, &block) if cls.respond_to?(:call)
    Object.new
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
def __rescues(*names)
    found = names.map { |name| __const(name) }.select { |cls| Class === cls && cls <= Exception }
    found.empty? ? [StandardError] : found
end
def __local(scope, name)
    scope.local_variable_defined?(name) ? scope.local_variable_get(name) : nil
end
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
class Ping < StandardError
end
v3 = 8.times()
v63 = v3.map() do
    v61 = Ractor.new() do
        v6 = Mutex.new()
        v7 = ConditionVariable.new()
        v8 = false
        v25 = Thread.new() do
            while (!v8)
                begin
                    v13 = Object
                    v14 = :never
                    v15 = { v13 => v14 }
                    v22 = Thread.handle_interrupt(v15) do
                        v20 = v6.synchronize() do
                            v18 = v7.wait(v6)
                            next v18
                        end
                        next v20
                    end
                rescue *__rescues("Ping") => v24
                end
            end
        end
        v51 = Thread.new() do
            v27 = Time.now()
            v29 = (v27 + 0.05)
            while (Time.now() < v29)
                v46 = v6.synchronize() do
                    v34 = v7.signal()
                    v44 = Float::NAN.times() do
                        begin
                            v38 = v25.raise(Ping)
                        rescue StandardError => v40
                            v41 = nil
                        end
                        v43 = sleep(0.0005)
                    end
                    next v44
                end
                v48 = sleep(0.002)
            end
            v8 = true
            next v8
        end
        v52 = v51.join()
        while (!v25.join(0.001))
            v60 = v6.synchronize() do
                v58 = v7.broadcast()
                next v58
            end
        end
    end
    next v61
end
v68 = v63.each() do |v65|
    v66 = v65.join()
    next v66
end
v69 = :ok
