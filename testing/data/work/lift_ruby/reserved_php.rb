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
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
def __foreign_send(object, name, *args, **named, &block)
    found = __reach(object, name)
    if found.nil? && SEQ_ALIASES.key?(name)
        name = SEQ_ALIASES[name]
        found = __reach(object, name)
    end
    if block.nil? && (Proc === args.last || Method === args.last) && SEQ_BLOCK_METHODS.include?(name)
        block = args.pop.to_proc
    end
    return __apply(found, args, named, block) if found
    return __foreign_send(args[0], name, *args.drop(1)) if Math == object && Numeric === args[0]
    __invoke(__prop(object, name), *args, **named, &block)
end
class Holder_1
    def initialize(*)
    end
    def _1_m(*, _1_kw: 0)
        v4 = _1_kw
        return v4
    end
    def _8_m(*, _8_kw: 1)
        v8 = _8_kw
        return v8
    end
    def _9_m(*, _9_kw: 2)
        v12 = _9_kw
        return v12
    end
    def it(*, it: 3)
        v16 = it
        return v16
    end
    def __method__(*, __method__: 4)
        v20 = __method__
        return v20
    end
    def __FILE__(*, __FILE__: 5)
        v24 = binding.local_variable_get(:__FILE__)
        return v24
    end
    def __LINE__(*, __LINE__: 6)
        v28 = binding.local_variable_get(:__LINE__)
        return v28
    end
    def BEGIN(*, bEGIN: 7)
        v32 = bEGIN
        return v32
    end
    def end(*, end: 8)
        v36 = binding.local_variable_get(:end)
        return v36
    end
    def class(*, class: 9)
        v40 = binding.local_variable_get(:class)
        return v40
    end
    def self(*, self: 10)
        v44 = binding.local_variable_get(:self)
        return v44
    end
    def nil(*, nil: 11)
        v48 = binding.local_variable_get(:nil)
        return v48
    end
    def defined?(*, defined_: 12)
        v52 = defined_
        return v52
    end
end
v54 = Holder_1.new()
v55 = v54._1_m()
puts(v55)
def _1_57(v58 = nil, *)
    return v58
end
v61 = _1_57("own")
puts(v61)
v63 = v54._8_m()
puts(v63)
def _8_65(v66 = nil, *)
    return v66
end
v69 = _8_65("own")
puts(v69)
v71 = v54._9_m()
puts(v71)
def _9_73(v74 = nil, *)
    return v74
end
v77 = _9_73("own")
puts(v77)
v79 = v54.it()
puts(v79)
def it_81(v82 = nil, *)
    return v82
end
v85 = it_81("own")
puts(v85)
v87 = v54.__method__()
puts(v87)
def __method___89(v90 = nil, *)
    return v90
end
v93 = __method___89("own")
puts(v93)
v95 = v54.__FILE__()
puts(v95)
def __FILE___97(v98 = nil, *)
    return v98
end
v101 = __FILE___97("own")
puts(v101)
v103 = v54.__LINE__()
puts(v103)
def __LINE___105(v106 = nil, *)
    return v106
end
v109 = __LINE___105("own")
puts(v109)
v111 = v54.BEGIN()
puts(v111)
def bEGIN_113(v114 = nil, *)
    return v114
end
v117 = bEGIN_113("own")
puts(v117)
v119 = v54.end()
puts(v119)
def end_121(v122 = nil, *)
    return v122
end
v125 = end_121("own")
puts(v125)
v127 = __foreign_send(v54, "class")
puts(v127)
def class_129(v130 = nil, *)
    return v130
end
v133 = class_129("own")
puts(v133)
v135 = v54.self()
puts(v135)
def self_137(v138 = nil, *)
    return v138
end
v141 = self_137("own")
puts(v141)
v143 = v54.nil()
puts(v143)
def nil_145(v146 = nil, *)
    return v146
end
v149 = nil_145("own")
puts(v149)
v151 = v54.defined?()
puts(v151)
def defined__153(v154 = nil, *)
    return v154
end
v157 = defined__153("own")
puts(v157)
